import io, logging, os
from typing import Literal
from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from google import genai
from google.genai import types
from PIL import Image
from pydantic import BaseModel, Field

load_dotenv()
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")
client = genai.Client(api_key=os.environ["GOOGLE_API_KEY"])
app = FastAPI(title="CutIQ API")
MAX_BYTES = 1_000_000  # uploads up to 1 MB stay in memory, never spooled to disk

class Best(BaseModel):
    name: str
    match_score: int = Field(ge=0, le=100)
    why_it_works: list[str] = Field(min_length=2, max_length=3)

class Avoid(BaseModel):
    name: str
    why_not: list[str] = Field(min_length=1, max_length=2)

class Result(BaseModel):
    face_shape: Literal["Oval", "Round", "Square", "Diamond", "Heart", "Oblong"]
    traits: list[str] = Field(min_length=3, max_length=4)
    best_haircuts: list[Best] = Field(min_length=3, max_length=4)
    avoid_haircuts: list[Avoid] = Field(min_length=2, max_length=3)

class Answer(BaseModel):
    problem: str | None = None
    result: Result | None = None

PROMPT = """You are an expert barber. The 4 photos are labelled Front, Left, Right, Back.
If any is too dark or blurry, or does not show a head from that angle, set "problem" to a short
message naming the photo, and leave "result" null. Otherwise set "problem" to null and fill "result":
face shape, 3-4 short hair/face traits, 3-4 best haircuts (highest match first) and 2-3 to avoid.
Bullets are short, specific and kind. Comment only on hair and proportions."""

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/analyze-hair", response_model=Result)
async def analyze_hair(front: UploadFile | None = File(None), left: UploadFile | None = File(None),
                       right: UploadFile | None = File(None), back: UploadFile | None = File(None)):
    parts: list = [PROMPT]
    for label, f in {"Front": front, "Left": left, "Right": right, "Back": back}.items():
        if f is None:
            raise HTTPException(400, f"{label} photo is missing.")
        data = await f.read()
        await f.close()
        if len(data) > MAX_BYTES:
            raise HTTPException(413, f"{label} photo is too large.")
        try:
            Image.open(io.BytesIO(data)).verify()
        except Exception:
            raise HTTPException(422, f"{label} photo is unreadable. Please retake it.")
        parts += [f"{label}:", types.Part.from_bytes(data=data, mime_type="image/jpeg")]
    try:
        res = await client.aio.models.generate_content(
            model=MODEL, contents=parts,
            config=types.GenerateContentConfig(response_mime_type="application/json",
                                               response_json_schema=Answer.model_json_schema()))
        answer = Answer.model_validate_json(res.text)
    except Exception:
        logging.exception("Gemini request failed")
        raise HTTPException(502, "The analysis failed. Please try again.")
    if answer.problem or not answer.result:
        raise HTTPException(422, answer.problem or "Could not read your photos. Please retake them.")
    return answer.result
