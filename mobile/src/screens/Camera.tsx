import { useRef, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Ellipse, Line } from 'react-native-svg';
import { Images, SwitchCamera, X } from 'lucide-react-native';
import { Button, T } from '../ui';
import { C } from '../theme';
import { ANGLES, remove, useScan } from '../store';

const HINTS = ['Look straight ahead', 'Turn head to your left', 'Turn head to your right', 'Show back of your head'];

export default function Camera({ navigation, route }: any) {
  const retake: number | undefined = route.params?.retake;
  const { photos, setPhoto, reset } = useScan();
  const [step, setStep] = useState(retake ?? 0);
  const [facing, setFacing] = useState<'front' | 'back'>('front');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [permission, request] = useCameraPermissions();
  const cam = useRef<CameraView>(null);

  async function capture(fromGallery: boolean) {
    if (busy) return;
    setBusy(true);
    try {
      let uri: string;
      if (fromGallery) {
        const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
        if (r.canceled) return;
        uri = r.assets[0].uri;
      } else {
        const shot = await cam.current?.takePictureAsync({ quality: 0.8 });
        if (!shot) return;
        uri = shot.uri;
      }
      // Resize and compress so each upload is small
      const image = await ImageManipulator.manipulate(uri).resize({ width: 900 }).renderAsync();
      const out = await image.saveAsync({ compress: 0.7, format: SaveFormat.JPEG });
      remove(uri);
      setPhoto(step, out.uri);
      if (retake !== undefined) return navigation.goBack();
      if (step < 3) setStep(step + 1);
      else { setStep(0); navigation.replace('Review'); }
    } catch {
      Alert.alert('Photo not captured', 'Please try again.');
    } finally { setBusy(false); }
  }

  const close = () => { if (retake === undefined) reset(); navigation.goBack(); };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#121214', padding: 16, gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: '#333' }}>
          <View style={{ width: `${(step + 1) * 25}%`, height: 6, borderRadius: 3, backgroundColor: C.good }} />
        </View>
        <T color="#fff">{step + 1} of 4</T>
        <Pressable onPress={close} hitSlop={12} accessibilityLabel="Close"><X color="#fff" /></Pressable>
      </View>
      <View style={{ flex: 1, borderRadius: 20, overflow: 'hidden' }}>
        {permission?.granted
          ? <CameraView ref={cam} style={StyleSheet.absoluteFill} facing={facing} onCameraReady={() => setReady(true)} />
          : <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' }}>
              <T>Camera access is needed to take photos. You can also use the gallery button.</T>
              <Button label="Allow camera" onPress={request} />
            </View>}
        {permission?.granted && <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
          <Ellipse cx="50%" cy="50%" rx="35%" ry="38%" stroke="rgba(255,255,255,0.6)" strokeWidth={2} fill="none" />
          <Line x1="50%" y1="12%" x2="50%" y2="88%" stroke="rgba(255,255,255,0.25)" />
          <Line x1="15%" y1="45%" x2="85%" y2="45%" stroke="rgba(255,255,255,0.25)" />
        </Svg>}
        <T w="s" style={{ position: 'absolute', top: 16, alignSelf: 'center', backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, overflow: 'hidden' }}>{HINTS[step]}</T>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 10 }}>
        {photos.map((uri, i) => (
          <View key={i} style={{ width: 56, height: 64, borderRadius: 10, overflow: 'hidden', borderWidth: 2, borderColor: i === step ? C.good : '#444', alignItems: 'center', justifyContent: 'center' }}>
            {uri ? <Image source={{ uri }} style={{ width: '100%', height: '100%' }} /> : <T size={10} color="#aaa">{ANGLES[i]}</T>}
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}>
        <Pressable onPress={() => capture(true)} accessibilityLabel="Choose from gallery"><Images color="#fff" /></Pressable>
        <Pressable onPress={() => capture(false)} disabled={busy || !ready || !permission?.granted} accessibilityLabel="Take photo"
          style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: '#fff', borderWidth: 5, borderColor: '#777', opacity: busy ? 0.5 : 1 }} />
        <Pressable onPress={() => setFacing(facing === 'front' ? 'back' : 'front')} accessibilityLabel="Flip camera"><SwitchCamera color="#fff" /></Pressable>
      </View>
    </SafeAreaView>
  );
}
