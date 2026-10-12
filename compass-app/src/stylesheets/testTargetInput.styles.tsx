import { StyleSheet } from "react-native";
import { colors, fonts, labelText, radius } from "@/theme/theme";

export const styles = StyleSheet.create({
    card: {
        width: "100%",
        maxWidth: 400,
        padding: 14,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.line,
        borderStyle: "dashed",
        gap: 10,
    },
    title: {
        ...labelText,
        fontSize: 11,
        color: colors.textFaint,
    },
    row: {
        flexDirection: "row",
        gap: 10,
    },
    field: {
        flex: 1,
        gap: 4,
    },
    label: {
        ...labelText,
        fontSize: 11,
        color: colors.textMuted,
    },
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.lineStrong,
        borderRadius: radius.sm,
        paddingHorizontal: 10,
        paddingVertical: 8,
        fontFamily: fonts.mono,
        fontSize: 15,
        color: colors.text,
    },
})
