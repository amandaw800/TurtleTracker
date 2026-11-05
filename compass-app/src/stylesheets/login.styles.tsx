import { StyleSheet } from "react-native";
import { colors, fonts, labelText, radius } from "@/theme/theme";

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    fill: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        justifyContent: "center",
        width: "100%",
        maxWidth: 420,
        alignSelf: "center",
        paddingHorizontal: 24,
        paddingVertical: 32,
        gap: 32,
    },
    brand: {
        gap: 10,
    },
    title: {
        fontFamily: fonts.display,
        fontSize: 38,
        lineHeight: 46,
        color: colors.text,
    },
    subtitle: {
        fontFamily: fonts.body,
        fontSize: 16,
        lineHeight: 23,
        color: colors.textMuted,
    },
    form: {
        gap: 16,
    },
    field: {
        gap: 6,
    },
    label: {
        ...labelText,
        fontSize: 14,
        lineHeight: 18,
        color: colors.textMuted,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.lineStrong,
        borderRadius: radius.md,
        backgroundColor: colors.surface,
        paddingHorizontal: 14,
        paddingVertical: 14,
        fontFamily: fonts.body,
        fontSize: 16,
        color: colors.text,
    },
    button: {
        marginTop: 8,
        paddingVertical: 16,
        borderRadius: radius.md,
        backgroundColor: colors.accent,
        alignItems: "center",
    },
    buttonPressed: {
        backgroundColor: colors.accentPressed,
    },
    buttonDisabled: {
        backgroundColor: colors.surfaceRaised,
    },
    buttonText: {
        ...labelText,
        fontSize: 17,
        lineHeight: 22,
        color: colors.onAccent,
    },
    buttonTextDisabled: {
        color: colors.textFaint,
    },
    hint: {
        fontFamily: fonts.body,
        fontSize: 13,
        lineHeight: 17,
        color: colors.textFaint,
        textAlign: "center",
    },
})
