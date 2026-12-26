import { ReactNode } from 'react';
import { Pressable, Text, TextProps, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { C, F } from './theme';

export const T = ({ w = 'r', size = 15, color = C.dark, style, ...p }:
  TextProps & { w?: keyof typeof F; size?: number; color?: string }) =>
  <Text {...p} style={[{ fontFamily: F[w], fontSize: size, color }, style]} />;

export const Screen = ({ children }: { children: ReactNode }) =>
  <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, paddingHorizontal: 16 }}>{children}</SafeAreaView>;

export const Header = ({ title, onBack }: { title: string; onBack: () => void }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 }}>
    <Pressable onPress={onBack} hitSlop={12} accessibilityLabel="Back"><ArrowLeft color={C.dark} /></Pressable>
    <T w="b" size={20}>{title}</T>
  </View>
);

export const Button = ({ label, onPress, outline, disabled }:
  { label: string; onPress: () => void; outline?: boolean; disabled?: boolean }) => (
  <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button"
    style={{ height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginVertical: 8,
      backgroundColor: outline ? 'transparent' : C.dark, borderWidth: 1, borderColor: C.dark, opacity: disabled ? 0.4 : 1 }}>
    <T w="s" color={outline ? C.dark : '#fff'}>{label}</T>
  </Pressable>
);
