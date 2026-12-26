import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import { CircleCheck, Circle, ScanFace } from 'lucide-react-native';
import { Button, Screen, T } from '../ui';
import { C, card } from '../theme';
import { useScan } from '../store';
import { analyze } from '../api';

const STEPS = ['Mapping face proportions', 'Checking jawline & hairline', 'Matching best & worst haircuts'];

export default function Analyzing({ navigation }: any) {
  const { photos, setResult, reset } = useScan();
  const [error, setError] = useState('');
  const [done, setDone] = useState(0);
  const spin = useRef(new Animated.Value(0)).current;
  const request = useRef<AbortController | null>(null);

  const run = useCallback(async () => {
    setError(''); setDone(0);
    const ctrl = new AbortController();
    request.current = ctrl;
    const timeout = setTimeout(() => ctrl.abort(), 60000);
    try {
      const result = await analyze(photos, ctrl.signal);
      if (request.current !== ctrl) return;
      setResult(result);
      reset(); // delete the photos from the phone
      navigation.reset({ index: 1, routes: [{ name: 'Home' }, { name: 'Results' }] });
    } catch (e: any) {
      if (request.current === ctrl) setError(ctrl.signal.aborted ? 'The analysis timed out.' : e.message);
    } finally { clearTimeout(timeout); }
  }, [photos]);

  useEffect(() => {
    run();
    const loop = Animated.loop(Animated.timing(spin, { toValue: 1, duration: 1200, easing: Easing.linear, useNativeDriver: true }));
    loop.start();
    const tick = setInterval(() => setDone(d => Math.min(d + 1, 2)), 2500);
    return () => { loop.stop(); clearInterval(tick); const c = request.current; request.current = null; c?.abort(); };
  }, []);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', gap: 24 }}>
        <View style={{ alignSelf: 'center', width: 140, height: 140, alignItems: 'center', justifyContent: 'center' }}>
          <Animated.View style={{ position: 'absolute', width: 140, height: 140, borderRadius: 70, borderWidth: 6, borderColor: C.goodBg, borderTopColor: C.good, transform: [{ rotate }] }} />
          <ScanFace size={56} color={C.good} />
        </View>
        <T w="b" size={22} style={{ textAlign: 'center' }}>{error ? 'Analysis failed' : 'Analyzing Your Angles...'}</T>
        {error ? <View>
          <T color={C.bad} style={{ textAlign: 'center', marginBottom: 12 }}>{error}</T>
          <Button label="Retry" onPress={run} />
          <Button label="Back to photos" outline onPress={navigation.goBack} />
        </View> : <View style={[card, { gap: 14 }]}>
          {STEPS.map((s, i) => (
            <View key={s} style={{ flexDirection: 'row', gap: 10, opacity: i <= done ? 1 : 0.4 }}>
              {i < done ? <CircleCheck color={C.good} /> : <Circle color={C.muted} />}<T>{s}</T>
            </View>
          ))}
        </View>}
      </View>
    </Screen>
  );
}
