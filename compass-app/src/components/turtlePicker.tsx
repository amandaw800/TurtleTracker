import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { FlatList, Modal, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CUSTOM_TARGET_ID } from "@/context/turtlesContext";
import { styles } from "@/stylesheets/turtlePicker.styles";
import { colors } from "@/theme/theme";
import { Turtle } from "@/types/turtle";
import { timeAgo } from "@/utils/time";

type TurtlePickerProps = {
    turtles: Turtle[];
    /** A turtle id, CUSTOM_TARGET_ID, or null for nothing picked */
    selectedId: string | null;
    onSelect: (id: string) => void;
};

type Option = { id: string; title: string; subtitle: string };

/**
 * Dropdown for choosing which turtle to track. Opens a list from the bottom of the screen.
 */
export default function TurtlePicker({ turtles, selectedId, onSelect }: TurtlePickerProps) {
    const [isOpen, setIsOpen] = useState(false);

    const options: Option[] = [
        ...turtles.map((turtle) => ({ id: turtle.id, title: turtle.name, subtitle: timeAgo(turtle.spottedAt) })),
        // TEMPORARY: typed coordinates for testing
        { id: CUSTOM_TARGET_ID, title: "Custom coordinates", subtitle: "Testing only" },
    ];

    const selected = options.find((option) => option.id === selectedId);

    function choose(id: string) {
        onSelect(id);
        setIsOpen(false);
    }

    return (
        <>
            <Pressable
                style={({ pressed }) => [styles.field, pressed && styles.fieldPressed]}
                onPress={() => setIsOpen(true)}
                accessibilityRole="button"
            >
                <Ionicons name="locate" size={20} color={colors.signal} />
                <View style={styles.fieldTextBox}>
                    <Text style={styles.fieldLabel}>Target</Text>
                    <Text style={styles.fieldValue} numberOfLines={1}>
                        {selected ? selected.title : "None selected"}
                    </Text>
                </View>
                <Ionicons name="chevron-down" size={20} color={colors.textMuted} />
            </Pressable>

            <Modal visible={isOpen} transparent animationType="slide" onRequestClose={() => setIsOpen(false)}>
                {/* Tapping the dimmed area closes it */}
                <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)} />
                <SafeAreaView style={styles.sheet} edges={["bottom"]}>
                    <Text style={styles.sheetTitle}>Select target</Text>
                    <FlatList
                        data={options}
                        keyExtractor={(option) => option.id}
                        renderItem={({ item }) => {
                            const isSelected = item.id === selectedId;
                            return (
                                <Pressable
                                    style={[styles.option, isSelected && styles.optionSelected]}
                                    onPress={() => choose(item.id)}
                                >
                                    <View style={styles.optionTextBox}>
                                        <Text style={styles.optionTitle}>{item.title}</Text>
                                        <Text style={styles.optionSubtitle}>{item.subtitle}</Text>
                                    </View>
                                    {isSelected && <Ionicons name="checkmark" size={22} color={colors.signal} />}
                                </Pressable>
                            );
                        }}
                    />
                </SafeAreaView>
            </Modal>
        </>
    );
}
