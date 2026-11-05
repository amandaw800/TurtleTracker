import { getCardinalDirection, headingUpdater, locationUpdater } from "@/utils/getLocation"
import { Coordinate, getBearingDegrees, getDistanceMeters, metersToFeet } from "@/utils/distance";
import { styles } from "@/stylesheets/compass.styles";
import CompassDial from "@/components/compassDial";
import FoundTurtleButton from "@/components/foundTurtleButton";
import TurtlePicker from "@/components/turtlePicker";
import { useTurtles } from "@/context/turtlesContext";
import * as Haptics from "expo-haptics";
import * as Location from "expo-location";
import { router } from "expo-router";
import { Alert, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useRef, useState } from 'react';

// Within this distance GPS error makes the arrow unreliable, so hide it
const CLOSE_ENOUGH_FEET = 30;
// Must walk back out past this before it can buzz again, so GPS jitter around 30 ft doesn't keep buzzing
const BUZZ_RESET_FEET = 45;

/**
 * Tells the user which way to turn to face the target.
 */
function getTurnHint(bearing: number, heading: number): string {
    // How far right (clockwise) the target is from where the phone points, 0-360
    const relative = (bearing - heading + 360) % 360;

    if (relative < 20 || relative > 340) {
        return "Straight ahead";
    } else if (relative > 150 && relative < 210) {
        return "Turn around";
    } else if (relative < 180) {
        return "Turn right";
    } else {
        return "Turn left";
    }
}

/**
 * Rounds degrees for display, e.g. 7.4 -> "7°".
 */
function formatDegrees(degrees: number): string {
    // % 360 so 359.6 rounds to "0°" instead of "360°"
    return `${Math.round(degrees) % 360}°`;
}

export default function CompassPage() {

    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [heading, setHeading] = useState<number | null>(null);
    // Shared with the Home screen and notifications, so they can pick the turtle too
    const { turtles, trackedId, setTrackedId } = useTurtles();

    const trackedTurtle = turtles.find((turtle) => turtle.id === trackedId) ?? null;
    const target: Coordinate | null = trackedTurtle;

    useEffect(() => {
        let sub: Location.LocationSubscription | null = null;
        let headingSub: Location.LocationSubscription | null = null;

        async function startSensors() {
            try {
                sub = await locationUpdater(setLocation);
            } catch (error) {
                if (error instanceof Error) {
                    if (error.message === "services-off") {
                        Alert.alert("Location is off.", "Turn on Location Services in Settings.");
                    } else if (error.message === "permissions-denied") {
                        Alert.alert("Location needed", "Allow location access in Settings.");
                    } else {
                        Alert.alert("Something went wrong", "Couldn't get your location. Please try again.");
                    }

                } else {
                    Alert.alert("Something went wrong", "Couldn't get your location. Please try again.");
                }
                return;
            }

            // Separate try so a missing/broken compass doesn't stop GPS distance from working
            try {
                headingSub = await headingUpdater((h) => {
                    // trueHeading is -1 until GPS has a fix, so fall back to magnetic
                    setHeading(h.trueHeading >= 0 ? h.trueHeading : h.magHeading);
                });
            } catch {
                Alert.alert("Compass unavailable", "Couldn't read which way your phone is facing.");
            }
        }
        startSensors();
        return () => {
            sub?.remove();
            headingSub?.remove();
        };
    }, []);

    // Derived from state on every render, so no extra useState needed
    let distanceFeet: number | null = null;
    let bearing: number | null = null;
    if (location && target) {
        distanceFeet = metersToFeet(getDistanceMeters(location.coords, target));
        bearing = getBearingDegrees(location.coords, target);
    }

    const isClose = distanceFeet !== null && distanceFeet < CLOSE_ENOUGH_FEET;

    // Buzz once when you get close to the turtle
    const hasBuzzed = useRef(false);

    // Switching turtles lets the new one buzz too
    useEffect(() => {
        hasBuzzed.current = false;
    }, [trackedId]);

    useEffect(() => {
        if (distanceFeet === null) {
            return;
        }

        if (distanceFeet < CLOSE_ENOUGH_FEET && !hasBuzzed.current) {
            hasBuzzed.current = true;
            // Some devices have no vibration motor; that's fine
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        } else if (distanceFeet > BUZZ_RESET_FEET) {
            hasBuzzed.current = false;
        }
    }, [distanceFeet]);

    // GPS reports accuracy as a radius in meters (can be null)
    const accuracyFeet = location?.coords.accuracy != null ? metersToFeet(location.coords.accuracy) : null;

    let statusText: string;
    if (!target) {
        statusText = "Choose a turtle to track";
    } else if (!location) {
        statusText = "Finding your location...";
    } else if (isClose) {
        statusText = "Keep your eyes peeled for turtles";
    } else if (bearing !== null && heading !== null) {
        statusText = getTurnHint(bearing, heading);
    } else {
        statusText = `Head ${getCardinalDirection(bearing ?? 0)}`;
    }

    function handleFoundTurtle() {
        Alert.alert("Found the turtle?", undefined, [
            { text: "Cancel", style: "cancel" },
            {
                text: "Continue",
                onPress: () => {
                    if (!target) {
                        return;
                    }
                    router.push({
                        pathname: "/report",
                        params: {
                            latitude: String(target.latitude),
                            longitude: String(target.longitude),
                            // Lets the report mark this turtle as found
                            ...(trackedTurtle && { turtleId: trackedTurtle.id }),
                        },
                    });
                },
            },
        ]);
    }

    return (
        // Only pad the top; the tab bar already handles the bottom
        <SafeAreaView style={styles.screen} edges={["top"]}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <TurtlePicker turtles={turtles} selectedId={trackedId} onSelect={setTrackedId} />

                <View style={styles.header}>
                    {/* One Text so the number and "ft" share a baseline and are measured together */}
                    <Text style={styles.distance}>
                        {distanceFeet !== null ? Math.round(distanceFeet) : "---"}
                        <Text style={styles.distanceUnit}> ft</Text>
                    </Text>
                    <Text style={[styles.status, isClose && styles.closeStatus]}>{statusText}</Text>
                </View>

                <CompassDial heading={heading} bearing={isClose ? null : bearing} />

                {/* Instrument-style readouts: heading, bearing to target, GPS accuracy */}
                <View style={styles.readouts}>
                    <View style={styles.readout}>
                        <Text style={styles.readoutLabel}>Heading</Text>
                        <Text style={styles.readoutValue}>
                            {heading !== null ? `${formatDegrees(heading)} ${getCardinalDirection(heading)}` : "---"}
                        </Text>
                    </View>
                    <View style={[styles.readout, styles.readoutDivider]}>
                        <Text style={styles.readoutLabel}>Bearing</Text>
                        <Text style={styles.readoutValue}>
                            {bearing !== null ? `${formatDegrees(bearing)} ${getCardinalDirection(bearing)}` : "---"}
                        </Text>
                    </View>
                    <View style={[styles.readout, styles.readoutDivider]}>
                        <Text style={styles.readoutLabel}>GPS</Text>
                        <Text style={styles.readoutValue}>
                            {accuracyFeet !== null ? `±${Math.round(accuracyFeet)} ft` : "---"}
                        </Text>
                    </View>
                </View>

                <Text style={styles.coordinates}>
                    {location ? `${location.coords.latitude.toFixed(5)}, ${location.coords.longitude.toFixed(5)}` : "---"}
                </Text>

                {target && <FoundTurtleButton onPress={handleFoundTurtle} />}

            </ScrollView>
        </SafeAreaView>
    )
}
