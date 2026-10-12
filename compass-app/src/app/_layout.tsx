import { Barlow_400Regular, Barlow_500Medium } from "@expo-google-fonts/barlow";
import { BarlowCondensed_600SemiBold, BarlowCondensed_700Bold } from "@expo-google-fonts/barlow-condensed";
import { JetBrainsMono_500Medium, JetBrainsMono_700Bold } from "@expo-google-fonts/jetbrains-mono";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { TurtlesProvider } from "@/context/turtlesContext";
import NotificationListener from "@/components/notificationListener";
import { colors, fonts, labelText } from "@/theme/theme";

// Keep the splash screen up until the fonts are ready, so text doesn't flash in the wrong font
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BarlowCondensed_600SemiBold,
    BarlowCondensed_700Bold,
    Barlow_400Regular,
    Barlow_500Medium,
    JetBrainsMono_500Medium,
    JetBrainsMono_700Bold,
  });

  const ready = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    // Wraps every screen so they all share the same turtle list
    <TurtlesProvider>
      <NotificationListener />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" />
        {/* Opens on top of the tabs, with a header and back button */}
        <Stack.Screen
          name="report"
          options={{
            headerShown: true,
            title: "Report",
            headerBackTitle: "Back",
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.accent,
            headerTitleStyle: { ...labelText, color: colors.text, fontSize: 18 },
            headerBackTitleStyle: { fontFamily: fonts.label },
            headerShadowVisible: false,
          }}
        />
      </Stack>
    </TurtlesProvider>
  );
}
