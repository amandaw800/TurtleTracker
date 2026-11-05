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
    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    profileButton: {
        width: 38,
        height: 38,
        borderRadius: 19,
        flexShrink: 0,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.line,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        // Let the title shrink instead of pushing past the screen edge on narrow phones
        flexShrink: 1,
        fontFamily: fonts.display,
        fontSize: 38,
        lineHeight: 46,
        color: colors.text,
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
        lineHeight: 23,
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
        lineHeight: 17,
        color: colors.textMuted,
    },
    sectionCount: {
        fontFamily: fonts.number,
        fontSize: 13,
        lineHeight: 17,
        color: colors.textMuted,
    },
    emptyText: {
        fontFamily: fonts.body,
        fontSize: 15,
        lineHeight: 20,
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
        lineHeight: 21,
        color: colors.text,
    },
    rowMeta: {
        flexDirection: "row",
        gap: 10,
    },
    rowTime: {
        fontFamily: fonts.number,
        fontSize: 12,
        lineHeight: 16,
        color: colors.textMuted,
    },
    rowTracking: {
        ...labelText,
        fontSize: 12,
        lineHeight: 16,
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
        lineHeight: 17,
        color: colors.text,
    },
})
