# CutIQ

```
cutiq/
  backend/  main.py  requirements.txt  .env.example
  mobile/   App.tsx  app.json  .env.example
            src/ theme.ts ui.tsx store.tsx api.ts
            src/screens/ Onboarding Home Prep Camera Review Analyzing Results (.tsx)
```
Results.tsx covers both screen 7 (Best Suited) and 8 (Avoid).

## 1. Backend (Python 3.10+)
    cd backend
    python -m venv .venv
    source .venv/bin/activate        # Windows: .venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env             # then paste your key from Google AI Studio
    uvicorn main:app --host 0.0.0.0 --port 8000

## 2. Mobile (Node LTS)
From the folder that contains `cutiq`, create the Expo project elsewhere, then copy our files in:

    npx create-expo-app@latest cutiq-app --template blank-typescript@sdk-54
    cp -r cutiq/mobile/. cutiq-app/        # Windows: xcopy cutiq\mobile cutiq-app /E /Y /H
    cd cutiq-app
    npx expo install expo-camera expo-image-picker expo-image-manipulator expo-file-system expo-font @expo-google-fonts/inter @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage react-native-svg
    npm install lucide-react-native
    cp .env.example .env

SDK 54 is used so the App Store version of Expo Go can open it.

## 3. Test on a phone
1. Find your computer's Wi-Fi IP (`ipconfig` or `ifconfig`) and put it in `.env`.
2. On the phone's browser open `http://YOUR_IP:8000/health`. It should show {"ok":true}.
3. Run `npx expo start -c` and scan the QR code (Android: Expo Go; iPhone: Camera app).

Phone and computer must be on the same Wi-Fi. Allow Python through the firewall if step 2 fails.

## Privacy
The server keeps photos in memory only. The app deletes its temporary copies after a successful
analysis or a new scan. Photos are still sent to Google, so check the Gemini API data terms
(free-tier content may be used to improve Google's products) before real users try it.
