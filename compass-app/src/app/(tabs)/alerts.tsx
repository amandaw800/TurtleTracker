import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTurtles } from "@/context/turtlesContext";
import { styles } from "@/stylesheets/alerts.styles";
import { colors } from "@/theme/theme";
import { TurtleAlert } from "@/types/alert";
import { timeAgo } from "@/utils/time";

export default function AlertsPage() {
    const { alerts, turtles, markAllAlertsRead } = useTurtles();

    // Unread alerts stay highlighted while you're on this tab, then count as read once you leave
    useFocusEffect(
        useCallback(() => {
            return () => markAllAlertsRead();
        }, [markAllAlertsRead])
    );

    function openAlert(alert: TurtleAlert) {
        if (alert.type === "found") {
            router.navigate("/reports");
            return;
        }

        if (!alert.turtleId) {
            return;
        }

        const stillMissing = turtles.some((turtle) => turtle.id === alert.turtleId);
        if (!stillMissing) {
            Alert.alert("Already found", "This turtle has already been reported.");
            return;
        }

        router.push({ pathname: "/sighting/[id]", params: { id: alert.turtleId } });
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
                                        pressed && styles.rowPressed,
                                    ]}
                                    onPress={() => openAlert(alert)}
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
                                    <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
                                </Pressable>
                            );
                        })}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
