import { Image, Pressable, View } from 'react-native';
import { RotateCcw } from 'lucide-react-native';
import { Button, Header, Screen, T } from '../ui';
import { C } from '../theme';
import { ANGLES, useScan } from '../store';

export default function Review({ navigation }: any) {
  const { photos } = useScan();
  return (
    <Screen>
      <Header title="Review Your Photos" onBack={navigation.goBack} />
      <T color={C.muted} style={{ marginBottom: 12 }}>Ensure your hair and angles are clear</T>
      <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignContent: 'flex-start', rowGap: 12 }}>
        {ANGLES.map((a, i) => (
          <View key={a} style={{ width: '48%' }}>
            <Image source={{ uri: photos[i] ?? undefined }} style={{ width: '100%', aspectRatio: 0.8, borderRadius: 16, backgroundColor: C.line }} />
            <Pressable onPress={() => navigation.navigate('Camera', { retake: i })} accessibilityLabel={`Retake ${a}`}
              style={{ position: 'absolute', top: 8, right: 8, padding: 8, borderRadius: 20, backgroundColor: '#fff' }}>
              <RotateCcw size={18} color={C.dark} />
            </Pressable>
            <T w="s" style={{ marginTop: 4 }}>{a}</T>
          </View>
        ))}
      </View>
      <Button label="Analyze My Hair" disabled={photos.some(p => !p)} onPress={() => navigation.navigate('Analyzing')} />
    </Screen>
  );
}
