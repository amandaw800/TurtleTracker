import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTurtles } from "@/context/turtlesContext";
import { MOCK_FINDER_NAMES, makeMockSighting } from "@/data/mockTurtles";
import { styles } from "@/stylesheets/alerts.styles";
import { colors } from "@/theme/theme";
import { TurtleAlert } from "@/types/alert";
import { AlertMessage, foundMessage, sendLocalNotification, setupNotifications, sightingMessage } from "@/utils/notifications";
import { timeAgo } from "@/utils/time";

// Gives you time to lock your phone and see the notification arrive like a real one
const DEMO_DELAY_SECONDS = 5;

export default function AlertsPage() {
    const { alerts, turtles, setTrackedId, addTurtle, addAlert, markAllAlertsRead } = useTurtles();

    // Unread alerts stay highlighted while you're on this tab, then count as read once you leave
    useFocusEffect(
        useCallback(() => {
            return () => markAllAlertsRead();
        }, [markAllAlertsRead])
    );

    function openAlert(alert: TurtleAlert) {
        if (alert.type !== "sighting" || !alert.turtleId) {
            return;
        }

        const stillMissing = turtles.some((turtle) => turtle.id === alert.turtleId);
        if (!stillMissing) {
            Alert.alert("Already found", "This turtle has already been reported.");
            return;
        }

        setTrackedId(alert.turtleId);
        router.navigate("/compass");
    }

    /** Adds the alert to this list and sends it as a phone notification */
    async function sendDemoAlert(message: AlertMessage, turtleId?: string) {
        const allowed = await setupNotifications();
        if (!allowed) {
            Alert.alert("Notifications are off", "Turn them on in Settings.");
            return;
        }

        addAlert({ type: message.data.type, title: message.title, body: message.body, turtleId });
        await sendLocalNotification(message, DEMO_DELAY_SECONDS);
    }

    // TEMPORARY: the backend will do this when the drone actually spots a turtle
    async function simulateDroneSighting() {
        const turtle = makeMockSighting();
        addTurtle(turtle);
        await sendDemoAlert(sightingMessage(turtle), turtle.id);
    }

    // TEMPORARY: the backend will do this when someone else submits a report
    async function simulateSomeoneFound() {
        const name = MOCK_FINDER_NAMES[Math.floor(Math.random() * MOCK_FINDER_NAMES.length)];
        await sendDemoAlert(foundMessage(name));
    }

    return (
        // Only pad the top; the tab bar already handles the bottom
        <SafeAreaView style={styles.screen} edges={["top"]}>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>Alerts</Text>

                {alerts.length === 0 ? (
                    <View style={styles.empty}>
                        <Text style={styles.emptyTitle}>No alerts</Text>
                    </View>
                ) : (
                    <View style={styles.list}>
                        {alerts.map((alert) => {
                            const isSighting = alert.type === "sighting";
                            return (
                                <Pressable
                                    key={alert.id}
                                    style={({ pressed }) => [
                                        styles.row,
                                        !alert.read && styles.rowUnread,
                                        pressed && isSighting && styles.rowPressed,
                                    ]}
                                    onPress={() => openAlert(alert)}
                                    disabled={!isSighting}
                                >
                                    {/* Bar on the left lights up while unread */}
                                    <View style={[styles.unreadBar, !alert.read && styles.unreadBarOn]} />
                                    <View style={styles.rowTextBox}>
                                        <View style={styles.rowTop}>
                                            <Text style={[styles.rowTag, isSighting ? styles.tagSighting : styles.tagFound]}>
                                                {isSighting ? "Drone" : "Report"}
                                            </Text>
                                            <Text style={styles.rowTime}>{timeAgo(alert.createdAt)}</Text>
                                        </View>
                                        <Text style={styles.rowTitle}>{alert.title}</Text>
                                        {alert.body !== "" && <Text style={styles.rowBody}>{alert.body}</Text>}
                                    </View>
                                    {isSighting && <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />}
                                </Pressable>
                            );
                        })}
                    </View>
                )}

                {/* TEMPORARY: remove once the backend sends real notifications */}
                <View style={styles.demoCard}>
                    <View style={styles.demoHeader}>
                        <Text style={styles.demoTitle}>Demo notifications</Text>
                        <Text style={styles.demoText}>+{DEMO_DELAY_SECONDS}s</Text>
                    </View>
                    <Pressable style={({ pressed }) => [styles.demoButton, pressed && styles.demoButtonPressed]} onPress={simulateDroneSighting}>
                        <Text style={styles.demoButtonText}>Simulate drone sighting</Text>
                    </Pressable>
                    <Pressable style={({ pressed }) => [styles.demoButton, pressed && styles.demoButtonPressed]} onPress={simulateSomeoneFound}>
                        <Text style={styles.demoButtonText}>Simulate turtle found</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
