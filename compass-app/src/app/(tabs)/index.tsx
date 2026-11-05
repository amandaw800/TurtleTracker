import Ionicons from "@expo/vector-icons/Ionicons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@/context/authContext";
import { useTurtles } from "@/context/turtlesContext";
import { useDemoSimulation } from "@/hooks/useDemoSimulation";
import { styles } from "@/stylesheets/home.styles";
import { colors } from "@/theme/theme";
import { timeAgo } from "@/utils/time";

export default function Index() {
  const { turtles, trackedId } = useTurtles();
  const { userName, signOut } = useAuth();
  const { simulateSighting } = useDemoSimulation();

  // TEMPORARY hidden demo trigger: tap the title and the drone "spots" a turtle
  // 5 seconds later, giving you time to lock the phone and show the notification arriving
  function triggerDemoSighting() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    simulateSighting(5).catch(() => {});
  }

  function openAccountMenu() {
    Alert.alert(`Signed in as ${userName}`, undefined, [
      { text: "Cancel", style: "cancel" },
      { text: "Sign out", style: "destructive", onPress: signOut },
    ]);
  }

  function trackTurtle(id: string) {
    if (id === trackedId) {
      // Already confirmed and tracking: go straight back to the compass
      router.navigate("/compass");
      return;
    }

    // Show the drone photo first; "Yes, track it" there starts tracking
    router.push({ pathname: "/sighting/[id]", params: { id } });
  }

  return (
    // Only pad the top; the tab bar already handles the bottom
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.titleRow}>
          <Text
            style={styles.title}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.7}
            onPress={triggerDemoSighting}
            suppressHighlighting
          >
            Turtle Tracker
          </Text>
          {/* Account menu: shows who's signed in, with a sign out option */}
          <Pressable
            style={({ pressed }) => [styles.profileButton, pressed && styles.trackButtonPressed]}
            onPress={openAccountMenu}
            hitSlop={8}
            accessibilityLabel="Account"
          >
            <Ionicons name="person" size={18} color={colors.textMuted} />
          </Pressable>
        </View>

        <Pressable
          style={({ pressed }) => [styles.reportButton, pressed && styles.reportButtonPressed]}
          onPress={() => router.push("/report")}
        >
          <Ionicons name="camera" size={22} color={colors.onAccent} />
          <Text style={styles.reportTitle}>Report a turtle</Text>
          <Ionicons name="arrow-forward" size={20} color={colors.onAccent} />
        </Pressable>

        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Sightings</Text>
            <Text style={styles.sectionCount}>{turtles.length}</Text>
          </View>

          {turtles.length === 0 ? (
            <Text style={styles.emptyText}>No active sightings</Text>
          ) : (
            turtles.map((turtle) => {
              const isTracked = turtle.id === trackedId;
              return (
                <View key={turtle.id} style={styles.row}>
                  <View style={[styles.rowMarker, isTracked && styles.rowMarkerTracked]} />
                  <View style={styles.rowTextBox}>
                    <Text style={styles.rowName}>{turtle.name}</Text>
                    <View style={styles.rowMeta}>
                      <Text style={styles.rowTime}>{timeAgo(turtle.spottedAt)}</Text>
                      {isTracked && <Text style={styles.rowTracking}>Tracking</Text>}
                    </View>
                  </View>
                  <Pressable
                    style={({ pressed }) => [styles.trackButton, pressed && styles.trackButtonPressed]}
                    onPress={() => trackTurtle(turtle.id)}
                  >
                    <Text style={styles.trackButtonText}>{isTracked ? "Open" : "Track"}</Text>
                  </Pressable>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
