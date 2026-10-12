import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, Text } from "react-native";
import { styles } from "@/stylesheets/foundTurtleButton.styles";
import { colors } from "@/theme/theme";

type FoundTurtleButtonProps = {
    onPress: () => void;
};

export default function FoundTurtleButton({ onPress }: FoundTurtleButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            // Darken while held down so the user can tell it was tapped
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
            accessibilityRole="button"
        >
            <Ionicons name="checkmark" size={22} color={colors.onAccent} />
            <Text style={styles.text}>I found the turtle</Text>
        </Pressable>
    );
}
