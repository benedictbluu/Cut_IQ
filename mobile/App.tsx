import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { ScanProvider } from './src/store';
import { C } from './src/theme';
import Onboarding from './src/screens/Onboarding';
import Home from './src/screens/Home';
import Prep from './src/screens/Prep';
import Camera from './src/screens/Camera';
import Review from './src/screens/Review';
import Analyzing from './src/screens/Analyzing';
import Results from './src/screens/Results';

const Stack = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: C.bg } };

export default function App() {
  const [loaded] = useFonts({ Inter_400Regular, Inter_600SemiBold, Inter_700Bold });
  if (!loaded) return null;
  return (
    <SafeAreaProvider><ScanProvider><NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding" component={Onboarding} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Prep" component={Prep} />
        <Stack.Screen name="Camera" component={Camera} />
        <Stack.Screen name="Review" component={Review} />
        <Stack.Screen name="Analyzing" component={Analyzing} options={{ gestureEnabled: false }} />
        <Stack.Screen name="Results" component={Results} />
      </Stack.Navigator>
    </NavigationContainer></ScanProvider></SafeAreaProvider>
  );
}
