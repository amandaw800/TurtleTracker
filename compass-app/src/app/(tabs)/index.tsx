import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTurtles } from "@/context/turtlesContext";
import { styles } from "@/stylesheets/home.styles";
import { colors } from "@/theme/theme";
import { timeAgo } from "@/utils/time";

export default function Index() {
  const { turtles, trackedId, setTrackedId } = useTurtles();

  function trackTurtle(id: string) {
    setTrackedId(id);
    router.navigate("/compass");
  }

  return (
    // Only pad the top; the tab bar already handles the bottom
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Turtle Tracker</Text>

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
            <Text style={styles.sectionCount}>{String(turtles.length).padStart(2, "0")}</Text>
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
