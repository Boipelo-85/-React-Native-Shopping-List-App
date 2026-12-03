import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { Provider } from 'react-redux';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { RegistrationGate } from '@/components/RegistrationGate';
import { ShoppingPersistenceGate } from '@/components/ShoppingPersistenceGate';
import { store } from '@/store';
import { cormorantFonts } from '@/components/AppText';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const [fontsLoaded, fontError] = useFonts(cormorantFonts);
  const colorScheme = useColorScheme();

  if (!fontsLoaded && !fontError) return null;

  return (
    <Provider store={store}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <ShoppingPersistenceGate>
          <RegistrationGate>
            <AnimatedSplashOverlay />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="register" options={{ presentation: 'card' }} />
              <Stack.Screen name="login" options={{ presentation: 'card' }} />
            </Stack>
          </RegistrationGate>
        </ShoppingPersistenceGate>
      </ThemeProvider>
    </Provider>
  );
}
