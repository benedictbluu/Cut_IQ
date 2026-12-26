import { View } from 'react-native';
import { ScanFace, Scissors } from 'lucide-react-native';
import { Button, Screen, T } from '../ui';
import { C, card } from '../theme';
import { ANGLES } from '../store';

export default function Onboarding({ navigation }: any) {
  return (
    <Screen>
      <View style={{ flexDirection: 'row', gap: 8, alignSelf: 'center', marginTop: 16 }}>
        <Scissors color={C.good} /><T w="b" size={22}>CutIQ</T>
      </View>
      <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'center', justifyContent: 'center', gap: 12 }}>
        {ANGLES.map(a => (
          <View key={a} style={[card, { width: '40%', alignItems: 'center', gap: 8 }]}>
            <ScanFace size={48} color={C.good} /><T size={13} color={C.muted}>{a}</T>
          </View>
        ))}
      </View>
      <T w="b" size={28} style={{ textAlign: 'center' }}>Find Your Best Haircut</T>
      <T color={C.muted} style={{ textAlign: 'center', marginVertical: 12 }}>
        Scan all angles of your face for personalized matches and what to avoid.</T>
      <Button label="Get Started" onPress={() => navigation.replace('Home')} />
      <T size={12} color={C.muted} style={{ textAlign: 'center', marginBottom: 8 }}>Photos are deleted after analysis</T>
    </Screen>
  );
}
