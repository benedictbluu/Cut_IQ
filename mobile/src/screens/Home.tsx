import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Bell, Bookmark, Eye, House, Scan, Sun, User, Wind } from 'lucide-react-native';
import { Screen, T } from '../ui';
import { C, card } from '../theme';
import { loadSaved, Saved, useScan } from '../store';

export default function Home({ navigation }: any) {
  const [tab, setTab] = useState<'Home' | 'Saved'>('Home');
  const [saved, setSaved] = useState<Saved[]>([]);
  const { reset, setResult } = useScan();
  useFocusEffect(useCallback(() => { loadSaved().then(setSaved).catch(() => setSaved([])); }, []));
  const scan = () => { reset(); navigation.navigate('Prep'); };
  const soon = () => Alert.alert('Coming soon');
  const Tab = ({ name, Icon }: any) => (
    <Pressable onPress={() => setTab(name)} style={{ alignItems: 'center', padding: 8 }}>
      <Icon color={tab === name ? C.dark : C.muted} /><T size={12}>{name}</T>
    </Pressable>
  );
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 16, paddingVertical: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <T w="b" size={24} style={{ flex: 1 }}>{tab === 'Home' ? 'Hey there' : 'Saved'}</T>
          <Pressable onPress={soon}><User color={C.dark} /></Pressable>
          <Pressable onPress={soon}><Bell color={C.dark} /></Pressable>
        </View>
        {tab === 'Home' && <>
          <View style={{ backgroundColor: C.dark, borderRadius: 20, padding: 20, gap: 10 }}>
            <T w="s" size={11} color="#fff" style={{ alignSelf: 'flex-start', backgroundColor: C.good, padding: 6, borderRadius: 8 }}>NEW SCAN</T>
            <T w="b" size={22} color="#fff">Start New Face Scan</T>
            <T color="#D1D5DB">Takes ~30 sec • 4 photos</T>
            <Pressable onPress={scan} style={{ backgroundColor: '#fff', height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}>
              <T w="s">Scan Now</T>
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {([[Sun, 'Good lighting'], [Wind, 'Hair off face'], [Eye, 'Eye level']] as const).map(([Icon, label]) => (
              <View key={label} style={[card, { flex: 1, padding: 10, alignItems: 'center', gap: 6 }]}>
                <Icon color={C.good} /><T size={12} style={{ textAlign: 'center' }}>{label}</T>
              </View>
            ))}
          </View>
          <T w="s" size={17}>Recent Scans</T>
        </>}
        {!saved.length && <T color={C.muted} style={card}>No saved scans yet. Scan your face to get your first match.</T>}
        {(tab === 'Home' ? saved.slice(0, 3) : saved).map(s => (
          <Pressable key={s.id} style={card} onPress={() => { setResult(s.result); navigation.navigate('Results'); }}>
            <T w="s">{s.result.face_shape} face: {s.result.best_haircuts[0]?.name}</T>
            <T size={13} color={C.muted}>{s.date}</T>
          </Pressable>
        ))}
      </ScrollView>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderColor: C.line }}>
        <Tab name="Home" Icon={House} />
        <Pressable onPress={scan} style={{ flexDirection: 'row', gap: 8, backgroundColor: C.good, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 30 }}>
          <Scan color="#fff" size={20} /><T w="s" color="#fff">Scan</T>
        </Pressable>
        <Tab name="Saved" Icon={Bookmark} />
      </View>
    </Screen>
  );
}
