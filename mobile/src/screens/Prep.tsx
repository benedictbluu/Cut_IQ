import { View } from 'react-native';
import { ArrowLeft, ArrowRight, RotateCcw, ScanFace } from 'lucide-react-native';
import { Button, Header, Screen, T } from '../ui';
import { C, card } from '../theme';
import { ANGLES } from '../store';

const ICONS = [ScanFace, ArrowLeft, ArrowRight, RotateCcw];
export default function Prep({ navigation }: any) {
  return (
    <Screen>
      <Header title="Before You Scan" onBack={navigation.goBack} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 }}>
        {ANGLES.map((a, i) => { const Icon = ICONS[i]; return (
          <View key={a} style={[card, { width: '48%', height: 140, alignItems: 'center', justifyContent: 'center', gap: 8 }]}>
            <Icon size={44} color={C.dark} /><T w="s">{a}</T>
          </View>); })}
      </View>
      <T color={C.good} style={{ backgroundColor: C.goodBg, padding: 14, borderRadius: 14, marginTop: 16 }}>
        Hold phone at arm's length for accurate proportions.</T>
      <View style={{ flex: 1 }} />
      <Button label="Open Camera" onPress={() => navigation.navigate('Camera')} />
    </Screen>
  );
}
