import { StyleSheet } from "react-native";
import { colors, fonts, labelText, radius } from "@/theme/theme";

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        width: "100%",
        maxWidth: 500,
        alignSelf: "center",
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 32,
        gap: 28,
    },
    title: {
        fontFamily: fonts.display,
        fontSize: 40,
        lineHeight: 42,
        color: colors.text,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    reportButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 18,
        paddingHorizontal: 18,
        borderRadius: radius.md,
        backgroundColor: colors.accent,
    },
    reportButtonPressed: {
        backgroundColor: colors.accentPressed,
    },
    reportTitle: {
        ...labelText,
        flex: 1,
        fontSize: 18,
        color: colors.onAccent,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "baseline",
        justifyContent: "space-between",
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: colors.line,
    },
    sectionTitle: {
        ...labelText,
        fontSize: 13,
        color: colors.textMuted,
    },
    sectionCount: {
        fontFamily: fonts.mono,
        fontSize: 13,
        color: colors.textMuted,
    },
    emptyText: {
        fontFamily: fonts.body,
        fontSize: 15,
        color: colors.textFaint,
        paddingVertical: 16,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: colors.line,
    },
    // Thin bar on the left that lights up for the tracked turtle
    rowMarker: {
        width: 3,
        alignSelf: "stretch",
        backgroundColor: colors.line,
    },
    rowMarkerTracked: {
        backgroundColor: colors.signal,
    },
    rowTextBox: {
        flex: 1,
        gap: 4,
    },
    rowName: {
        fontFamily: fonts.bodyMedium,
        fontSize: 16,
        color: colors.text,
    },
    rowMeta: {
        flexDirection: "row",
        gap: 10,
    },
    rowTime: {
        fontFamily: fonts.mono,
        fontSize: 12,
        color: colors.textMuted,
        textTransform: "uppercase",
    },
    rowTracking: {
        ...labelText,
        fontSize: 12,
        color: colors.signal,
    },
    trackButton: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: radius.sm,
        borderWidth: 1,
        borderColor: colors.lineStrong,
    },
    trackButtonPressed: {
        backgroundColor: colors.surfaceRaised,
    },
    trackButtonText: {
        ...labelText,
        fontSize: 13,
        color: colors.text,
    },
})
