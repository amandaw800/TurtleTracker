import { StyleSheet } from "react-native";
import { colors, labelText, radius } from "@/theme/theme";

export const styles = StyleSheet.create({
    button: {
        width: "100%",
        maxWidth: 400,
        paddingVertical: 16,
        borderRadius: radius.md,
        backgroundColor: colors.accent,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    pressed: {
        backgroundColor: colors.accentPressed,
    },
    text: {
        ...labelText,
        color: colors.onAccent,
        fontSize: 18,
        lineHeight: 23,
    },
})
