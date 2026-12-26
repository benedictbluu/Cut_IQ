import { useState } from 'react';
import { Alert, Pressable, ScrollView, View } from 'react-native';
import { Scissors } from 'lucide-react-native';
import { Button, Header, Screen, T } from '../ui';
import { C, card } from '../theme';
import { saveResult, useScan } from '../store';

export default function Results({ navigation }: any) {
  const { result, reset } = useScan();
  const [avoid, setAvoid] = useState(false);
  const [saved, setSaved] = useState(false);
  if (!result) return null;
  const items: any[] = avoid ? result.avoid_haircuts : result.best_haircuts;
  const accent = avoid ? C.bad : C.good;
  const tint = avoid ? C.badBg : C.goodBg;
  const save = async () => {
    try { await saveResult(result); setSaved(true); }
    catch { Alert.alert('Not saved', 'Please try again.'); }
  };
  return (
    <Screen>
      <Header title="Your Analysis" onBack={navigation.goBack} />
      <ScrollView contentContainerStyle={{ gap: 12, paddingBottom: 12 }}>
        <View style={[card, { gap: 10 }]}>
          <T w="s" color="#fff" style={{ alignSelf: 'flex-start', backgroundColor: C.good, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14, overflow: 'hidden' }}>{result.face_shape} Face</T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {result.traits.map(t => <T key={t} size={12} style={{ borderWidth: 1, borderColor: C.line, borderRadius: 12, padding: 6 }}>{t}</T>)}
          </View>
        </View>
        <View style={{ flexDirection: 'row', backgroundColor: C.line, borderRadius: 14, padding: 4 }}>
          {['Best Suited', 'Avoid'].map((label, i) => {
            const on = avoid === (i === 1);
            return (
              <Pressable key={label} onPress={() => setAvoid(i === 1)} style={{ flex: 1, alignItems: 'center', padding: 10, borderRadius: 11, backgroundColor: on ? (i ? C.bad : C.dark) : 'transparent' }}>
                <T w="s" color={on ? '#fff' : C.muted}>{label}</T>
              </Pressable>
            );
          })}
        </View>
        {items.map(h => (
          <View key={h.name} style={[card, { flexDirection: 'row', gap: 12 }]}>
            <View style={{ width: 56, height: 56, borderRadius: 12, backgroundColor: tint, alignItems: 'center', justifyContent: 'center' }}>
              <Scissors color={accent} />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <T w="s">{h.name}</T>
              <T w="s" size={12} color={accent}>{avoid ? 'Skip' : `${h.match_score}% Match`}</T>
              {(avoid ? h.why_not : h.why_it_works).map((w: string) => <T key={w} size={13} color={C.muted}>• {w}</T>)}
            </View>
          </View>
        ))}
      </ScrollView>
      {avoid && <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}><Button outline disabled={saved} label={saved ? 'Saved' : 'Save Result'} onPress={save} /></View>
        <View style={{ flex: 1 }}><Button label="Scan Again" onPress={() => { reset(); navigation.reset({ index: 1, routes: [{ name: 'Home' }, { name: 'Prep' }] }); }} /></View>
      </View>}
    </Screen>
  );
}
