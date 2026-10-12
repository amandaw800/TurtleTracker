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
        gap: 24,
    },
    title: {
        fontFamily: fonts.display,
        fontSize: 40,
        lineHeight: 42,
        color: colors.text,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    empty: {
        paddingVertical: 32,
        borderTopWidth: 1,
        borderTopColor: colors.line,
    },
    emptyTitle: {
        fontFamily: fonts.body,
        fontSize: 15,
        color: colors.textFaint,
    },
    list: {
        borderTopWidth: 1,
        borderTopColor: colors.line,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        paddingVertical: 14,
        paddingRight: 4,
        borderBottomWidth: 1,
        borderBottomColor: colors.line,
    },
    rowUnread: {
        backgroundColor: colors.surface,
    },
    rowPressed: {
        backgroundColor: colors.surfaceRaised,
    },
    unreadBar: {
        width: 3,
        alignSelf: "stretch",
    },
    unreadBarOn: {
        backgroundColor: colors.accent,
    },
    rowTextBox: {
        flex: 1,
        gap: 4,
    },
    rowTop: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    rowTag: {
        ...labelText,
        fontSize: 12,
    },
    tagSighting: {
        color: colors.signal,
    },
    tagFound: {
        color: colors.accent,
    },
    rowTime: {
        fontFamily: fonts.mono,
        fontSize: 12,
        color: colors.textFaint,
        textTransform: "uppercase",
    },
    rowTitle: {
        fontFamily: fonts.bodyMedium,
        fontSize: 16,
        color: colors.text,
    },
    rowBody: {
        fontFamily: fonts.body,
        fontSize: 14,
        color: colors.textMuted,
    },
    demoCard: {
        padding: 14,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.line,
        borderStyle: "dashed",
        gap: 8,
    },
    demoHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "baseline",
    },
    demoTitle: {
        ...labelText,
        fontSize: 11,
        color: colors.textFaint,
    },
    demoText: {
        fontFamily: fonts.mono,
        fontSize: 11,
        color: colors.textFaint,
    },
    demoButton: {
        paddingVertical: 12,
        borderRadius: radius.sm,
        borderWidth: 1,
        borderColor: colors.lineStrong,
        alignItems: "center",
    },
    demoButtonPressed: {
        backgroundColor: colors.surfaceRaised,
    },
    demoButtonText: {
        ...labelText,
        fontSize: 14,
        color: colors.text,
    },
})
