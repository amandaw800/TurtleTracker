import { StyleSheet } from "react-native";
import { colors, fonts, labelText, radius } from "@/theme/theme";

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "black",
    },
    fill: {
        flex: 1,
    },
    centered: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        backgroundColor: colors.background,
    },
    // Camera-permission screen
    permissionCard: {
        width: "100%",
        maxWidth: 360,
        padding: 24,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.line,
        backgroundColor: colors.surface,
        alignItems: "center",
        gap: 12,
    },
    permissionTitle: {
        ...labelText,
        fontSize: 20,
        lineHeight: 26,
        color: colors.text,
        textAlign: "center",
    },
    permissionText: {
        fontFamily: fonts.body,
        fontSize: 15,
        lineHeight: 21,
        color: colors.textMuted,
        textAlign: "center",
    },
    permissionButton: {
        alignSelf: "stretch",
        marginTop: 8,
        paddingVertical: 14,
        borderRadius: radius.md,
        backgroundColor: colors.accent,
        alignItems: "center",
    },
    permissionCancel: {
        paddingVertical: 8,
    },
    permissionCancelText: {
        ...labelText,
        fontSize: 14,
        lineHeight: 18,
        color: colors.textMuted,
    },
    bottomBar: {
        padding: 20,
        gap: 14,
        backgroundColor: colors.background,
    },
    question: {
        ...labelText,
        color: colors.text,
        fontSize: 18,
        lineHeight: 23,
        textAlign: "center",
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
    },
    grow: {
        flex: 1,
    },
    primaryButton: {
        paddingVertical: 14,
        borderRadius: radius.md,
        backgroundColor: colors.accent,
        alignItems: "center",
    },
    primaryButtonText: {
        ...labelText,
        color: colors.onAccent,
        fontSize: 16,
        lineHeight: 21,
    },
    secondaryButton: {
        minWidth: 90,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.lineStrong,
        alignItems: "center",
    },
    secondaryButtonText: {
        ...labelText,
        color: colors.text,
        fontSize: 16,
        lineHeight: 21,
    },
    counter: {
        minWidth: 90,
        alignItems: "center",
    },
    counterText: {
        fontFamily: fonts.number,
        color: colors.text,
        fontSize: 13,
        lineHeight: 17,
    },
    shutter: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: colors.text,
        borderWidth: 4,
        borderColor: colors.lineStrong,
    },
    shutterDisabled: {
        opacity: 0.4,
    },
})
