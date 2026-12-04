import { useFonts } from "expo-font";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";
import { Provider } from "react-redux";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { cormorantFonts } from "@/components/AppText";
import { RegistrationGate } from "@/components/RegistrationGate";
import { ShoppingPersistenceGate } from "@/components/ShoppingPersistenceGate";
import { store } from "@/store";

SplashScreen.preventAutoHideAsync();

//Initializing the attribute to work with section
export default function TabLayout() {
  const [fontsLoaded, fontError] = useFonts(cormorantFonts);
  const colorScheme = useColorScheme();

  if (!fontsLoaded && !fontError) return null;

  return (
    <Provider store={store}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <ShoppingPersistenceGate>
          <RegistrationGate>
            <AnimatedSplashOverlay />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(tabs)" />
              <Stack.Screen
                name="register"
                options={{ presentation: "card" }}
              />
              <Stack.Screen name="login" options={{ presentation: "card" }} />
            </Stack>
          </RegistrationGate>
        </ShoppingPersistenceGate>
      </ThemeProvider>
    </Provider>
  );
}
