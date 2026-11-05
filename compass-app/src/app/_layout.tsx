import { Rubik_400Regular, Rubik_500Medium, Rubik_600SemiBold, Rubik_700Bold } from "@expo-google-fonts/rubik";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { AuthProvider, useAuth } from "@/context/authContext";
import { TurtlesProvider } from "@/context/turtlesContext";
import NotificationListener from "@/components/notificationListener";
import { colors, fonts, labelText } from "@/theme/theme";

// Keep the splash screen up until the fonts are ready, so text doesn't flash in the wrong font
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Rubik_400Regular,
    Rubik_500Medium,
    Rubik_600SemiBold,
    Rubik_700Bold,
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
    <AuthProvider>
      {/* Wraps every screen so they all share the same turtle list */}
      <TurtlesProvider>
        <RootStack />
      </TurtlesProvider>
    </AuthProvider>
  );
}

function RootStack() {
  const { userName } = useAuth();
  const isSignedIn = userName !== null;

  // Header with a back button, for screens that open on top of the tabs
  const pushedScreenOptions = {
    headerShown: true,
    headerBackTitle: "Back",
    headerStyle: { backgroundColor: colors.background },
    headerTintColor: colors.accent,
    headerTitleStyle: { ...labelText, color: colors.text, fontSize: 18 },
    headerBackTitleStyle: { fontFamily: fonts.label },
    headerShadowVisible: false,
  };

  return (
    <>
      {/* Only after sign-in, so the notification permission prompt doesn't cover the login screen */}
      {isSignedIn && <NotificationListener />}
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        {/* Signed out: only the login screen exists. Signing in or out switches automatically */}
        <Stack.Protected guard={!isSignedIn}>
          <Stack.Screen name="login" />
        </Stack.Protected>

        <Stack.Protected guard={isSignedIn}>
          <Stack.Screen name="(tabs)" />
          {/* Opens on top of the tabs, with a header and back button */}
          <Stack.Screen name="report" options={{ ...pushedScreenOptions, title: "Report" }} />
          {/* Drone photo of a new sighting, to confirm it's a turtle before tracking it */}
          <Stack.Screen name="sighting/[id]" options={{ ...pushedScreenOptions, title: "Drone sighting" }} />
        </Stack.Protected>
      </Stack>
    </>
  );
}
