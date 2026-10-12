import { Text, TextInput, View } from "react-native";
import { useState } from "react";
import { Coordinate } from "@/utils/distance";
import { styles } from "@/stylesheets/testTargetInput.styles";
import { colors } from "@/theme/theme";

/**
 * Turns typed text into a coordinate number.
 * @returns The number, or null if the text isn't a valid coordinate within ±max
 */
function parseCoordinate(text: string, max: number): number | null {
    if (text.trim() === "") {
        return null;
    }

    const value = Number(text);

    if (Number.isNaN(value) || Math.abs(value) > max) {
        return null;
    }

    return value;
}

type TestTargetInputProps = {
    /** Called with the typed target, or null while it's empty/invalid */
    onTargetChange: (target: Coordinate | null) => void;
};

/**
 * TEMPORARY: lets you type a dummy target for testing.
 * Remove this once targets come from the backend.
 */
export default function TestTargetInput({ onTargetChange }: TestTargetInputProps) {
    const [latText, setLatText] = useState("");
    const [lonText, setLonText] = useState("");

    function update(newLatText: string, newLonText: string) {
        setLatText(newLatText);
        setLonText(newLonText);

        const latitude = parseCoordinate(newLatText, 90);
        const longitude = parseCoordinate(newLonText, 180);
        onTargetChange(latitude !== null && longitude !== null ? { latitude, longitude } : null);
    }

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Test target</Text>
            <View style={styles.row}>
                <View style={styles.field}>
                    <Text style={styles.label}>Latitude</Text>
                    <TextInput
                        style={styles.input}
                        value={latText}
                        onChangeText={(text) => update(text, lonText)}
                        placeholder="38.83191"
                        placeholderTextColor={colors.textFaint}
                        keyboardType="numbers-and-punctuation"
                    />
                </View>
                <View style={styles.field}>
                    <Text style={styles.label}>Longitude</Text>
                    <TextInput
                        style={styles.input}
                        value={lonText}
                        onChangeText={(text) => update(latText, text)}
                        placeholder="-77.30770"
                        placeholderTextColor={colors.textFaint}
                        keyboardType="numbers-and-punctuation"
                    />
                </View>
            </View>
        </View>
    );
}
