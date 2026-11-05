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
        gap: 16,
    },
    titleRow: {
        flexDirection: "row",
        alignItems: "baseline",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    title: {
        fontFamily: fonts.display,
        fontSize: 38,
        lineHeight: 46,
        color: colors.text,
    },
    count: {
        fontFamily: fonts.number,
        fontSize: 15,
        lineHeight: 20,
        color: colors.textMuted,
    },
    emptyText: {
        fontFamily: fonts.body,
        fontSize: 15,
        lineHeight: 20,
        color: colors.textFaint,
        paddingVertical: 16,
    },
    card: {
        padding: 14,
        gap: 12,
        borderRadius: radius.md,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.line,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    avatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.surfaceRaised,
    },
    avatarMine: {
        backgroundColor: colors.accent,
    },
    avatarText: {
        fontFamily: fonts.numberBold,
        fontSize: 15,
        color: colors.text,
    },
    avatarTextMine: {
        color: colors.onAccent,
    },
    cardHeaderText: {
        flex: 1,
        gap: 2,
    },
    cardTitle: {
        fontFamily: fonts.bodyMedium,
        fontSize: 16,
        lineHeight: 21,
        color: colors.text,
    },
    cardTime: {
        fontFamily: fonts.number,
        fontSize: 12,
        lineHeight: 16,
        color: colors.textMuted,
    },
    photoLarge: {
        width: "100%",
        aspectRatio: 4 / 3,
        borderRadius: radius.sm,
        backgroundColor: colors.surfaceRaised,
    },
    photoRow: {
        gap: 8,
    },
    photoSmall: {
        width: 180,
        height: 135,
        borderRadius: radius.sm,
        backgroundColor: colors.surfaceRaised,
    },
    notes: {
        fontFamily: fonts.body,
        fontSize: 15,
        lineHeight: 21,
        color: colors.text,
    },
    cardFooter: {
        gap: 2,
    },
    coordinates: {
        ...labelText,
        fontFamily: fonts.number,
        fontSize: 12,
        lineHeight: 16,
        color: colors.textMuted,
    },
    credit: {
        fontFamily: fonts.body,
        fontSize: 11,
        lineHeight: 14,
        color: colors.textFaint,
    },
});
