import { StyleSheet } from "react-native";
import { colors, fonts, labelText } from "@/theme/theme";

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
        fontSize: 38,
        lineHeight: 46,
        color: colors.text,
    },
    empty: {
        paddingVertical: 32,
        borderTopWidth: 1,
        borderTopColor: colors.line,
    },
    emptyTitle: {
        fontFamily: fonts.body,
        fontSize: 15,
        lineHeight: 20,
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
        lineHeight: 16,
    },
    tagSighting: {
        color: colors.signal,
    },
    tagFound: {
        color: colors.accent,
    },
    rowTime: {
        fontFamily: fonts.number,
        fontSize: 12,
        lineHeight: 16,
        color: colors.textFaint,
    },
    rowTitle: {
        fontFamily: fonts.bodyMedium,
        fontSize: 16,
        lineHeight: 21,
        color: colors.text,
    },
    rowBody: {
        fontFamily: fonts.body,
        fontSize: 14,
        lineHeight: 18,
        color: colors.textMuted,
    },
})
