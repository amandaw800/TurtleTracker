import Ionicons from "@expo/vector-icons/Ionicons";
import { Text, View } from "react-native";
import { DIAL_INNER, LABEL_SIZE, styles } from "@/stylesheets/compassDial.styles";
import { colors } from "@/theme/theme";

// One tick every 5°, 72 around the circle
const TICK_ANGLES = Array.from({ length: 72 }, (_, i) => i * 5);
// A label every 30°: letters at N/E/S/W, degree numbers in between
const LABEL_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30);
const CARDINALS: Record<number, string> = { 0: "N", 90: "E", 180: "S", 270: "W" };
// How far from the center the labels sit (just inside the ticks)
const LABEL_RADIUS = DIAL_INNER / 2 - 38;

type CompassDialProps = {
    /** Which way the phone faces, in degrees from north. null = no compass reading yet */
    heading: number | null;
    /** Which way the target is, in degrees from north. null = hide the arrow */
    bearing: number | null;
};

function tickStyle(angle: number) {
    if (angle === 0) {
        return styles.tickNorth;
    } else if (angle % 90 === 0) {
        return styles.tickCardinal;
    } else if (angle % 30 === 0) {
        return styles.tickMajor;
    }
    return styles.tickMinor;
}

export default function CompassDial({ heading, bearing }: CompassDialProps) {
    return (
        <View style={styles.wrapper}>
            <View style={styles.lubberLine} />

            {/* Turn the dial the opposite way you turn, so N keeps pointing north */}
            <View style={[styles.dial, { transform: [{ rotate: `${-(heading ?? 0)}deg` }] }]}>
                {TICK_ANGLES.map((angle) => (
                    <View key={angle} style={[styles.tickLayer, { transform: [{ rotate: `${angle}deg` }] }]}>
                        <View style={tickStyle(angle)} />
                    </View>
                ))}

                {LABEL_ANGLES.map((angle) => {
                    // Place each label around the circle, clockwise from the top
                    const radians = angle * Math.PI / 180;
                    const x = DIAL_INNER / 2 + LABEL_RADIUS * Math.sin(radians) - LABEL_SIZE / 2;
                    const y = DIAL_INNER / 2 - LABEL_RADIUS * Math.cos(radians) - LABEL_SIZE / 2;
                    const cardinal = CARDINALS[angle];

                    return (
                        <Text
                            key={angle}
                            style={[
                                styles.label,
                                cardinal ? styles.cardinalLabel : styles.degreeLabel,
                                angle === 0 && styles.northLabel,
                                { left: x, top: y },
                            ]}
                        >
                            {cardinal ?? angle}
                        </Text>
                    );
                })}

                {/* Arrow is inside the dial, so it only needs to rotate by the bearing */}
                {bearing !== null && (
                    <View style={[styles.arrowLayer, { transform: [{ rotate: `${bearing}deg` }] }]}>
                        <Ionicons name="caret-up" size={32} color={colors.signal} style={styles.arrowHead} />
                        <View style={styles.arrowShaft} />
                    </View>
                )}

                <View style={styles.centerPivot} />
            </View>
        </View>
    );
}
