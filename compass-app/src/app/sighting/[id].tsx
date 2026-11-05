import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTurtles } from "@/context/turtlesContext";
import { styles } from "@/stylesheets/sighting.styles";
import { colors } from "@/theme/theme";
import { getDistanceMeters, metersToFeet } from "@/utils/distance";
import { getCurrentLocation } from "@/utils/getLocation";
import { timeAgo } from "@/utils/time";

/**
 * Shows the drone photo of a new sighting so the user can confirm it's really a turtle
 * before walking out to find it.
 */
export default function SightingPage() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { turtles, setTrackedId, removeTurtle } = useTurtles();
    const turtle = turtles.find((t) => t.id === id) ?? null;

    // How far away it is, so the user knows what they're signing up for
    const [distanceFeet, setDistanceFeet] = useState<number | null>(null);

    useEffect(() => {
        if (!turtle) {
            return;
        }

        getCurrentLocation()
            .then((loc) => setDistanceFeet(metersToFeet(getDistanceMeters(loc.coords, turtle))))
            .catch(() => {
                // Not fatal: the distance just isn't shown
            });
    }, [turtle]);

    if (!turtle) {
        return (
            <SafeAreaView style={styles.screen} edges={["bottom"]}>
                <View style={styles.container}>
                    <Text style={styles.missingTitle}>Already found</Text>
                    <Text style={styles.missingText}>This turtle has already been reported.</Text>
                </View>
            </SafeAreaView>
        );
    }

    const detection = turtle.detection;

    function trackIt() {
        setTrackedId(turtle!.id);
        router.navigate("/compass");
    }

    function notATurtle() {
        Alert.alert("Not a turtle?", "This sighting will be removed.", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Remove",
                style: "destructive",
                onPress: () => {
                    removeTurtle(turtle!.id);
                    router.back();
                },
            },
        ]);
    }

    return (
        <SafeAreaView style={styles.screen} edges={["bottom"]}>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.metaRow}>
                    <Text style={styles.name}>{turtle.name}</Text>
                    <Text style={styles.meta}>
                        {timeAgo(turtle.spottedAt)}
                        {distanceFeet !== null && ` · ${Math.round(distanceFeet)} ft away`}
                    </Text>
                </View>

                {detection ? (
                    <View style={styles.photoBlock}>
                        <View style={styles.photoFrame}>
                            <Image source={detection.photo} style={styles.photo} contentFit="cover" transition={200} />
                            {/* Box around where the detector found the turtle */}
                            <View
                                style={[
                                    styles.detectionBox,
                                    {
                                        left: `${detection.box.x * 100}%`,
                                        top: `${detection.box.y * 100}%`,
                                        width: `${detection.box.width * 100}%`,
                                        height: `${detection.box.height * 100}%`,
                                    },
                                ]}
                            >
                                <View style={styles.detectionLabel}>
                                    <Text style={styles.detectionLabelText}>
                                        Box turtle {Math.round(detection.confidence * 100)}%
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.droneTag}>
                                <Ionicons name="airplane" size={12} color={colors.onAccent} />
                                <Text style={styles.droneTagText}>Drone camera</Text>
                            </View>
                        </View>
                        {detection.photoCredit && <Text style={styles.credit}>{detection.photoCredit}</Text>}
                    </View>
                ) : (
                    <View style={styles.noPhoto}>
                        <Text style={styles.missingText}>No photo for this sighting</Text>
                    </View>
                )}

                <Text style={styles.questionTitle}>Is this a turtle?</Text>

                <View style={styles.buttons}>
                    <Pressable
                        style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
                        onPress={trackIt}
                    >
                        <Ionicons name="compass" size={20} color={colors.onAccent} />
                        <Text style={styles.primaryButtonText}>Yes, track it</Text>
                    </Pressable>
                    <Pressable
                        style={({ pressed }) => [styles.secondaryButton, pressed && styles.secondaryButtonPressed]}
                        onPress={notATurtle}
                    >
                        <Text style={styles.secondaryButtonText}>Not a turtle</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
