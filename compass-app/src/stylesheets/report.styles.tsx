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
        paddingTop: 8,
        paddingBottom: 24,
        gap: 28,
    },
    locationRow: {
        flexDirection: "row",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 12,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.line,
    },
    location: {
        flexShrink: 1,
        fontFamily: fonts.mono,
        fontSize: 13,
        color: colors.text,
    },
    section: {
        gap: 12,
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
    photoGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },
    photoWrapper: {
        width: 96,
        height: 96,
    },
    photo: {
        width: "100%",
        height: "100%",
        borderRadius: radius.sm,
        backgroundColor: colors.surface,
    },
    removeButton: {
        position: "absolute",
        top: 4,
        right: 4,
        width: 24,
        height: 24,
        borderRadius: radius.sm,
        backgroundColor: colors.overlay,
        alignItems: "center",
        justifyContent: "center",
    },
    photoButtons: {
        flexDirection: "row",
        gap: 8,
    },
    photoButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 14,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.lineStrong,
        backgroundColor: colors.surface,
    },
    photoButtonPressed: {
        backgroundColor: colors.surfaceRaised,
    },
    photoButtonText: {
        ...labelText,
        fontSize: 15,
        color: colors.text,
    },
    notesInput: {
        minHeight: 120,
        borderWidth: 1,
        borderColor: colors.lineStrong,
        borderRadius: radius.md,
        backgroundColor: colors.surface,
        padding: 12,
        fontFamily: fonts.body,
        fontSize: 16,
        color: colors.text,
        // Android centers multiline text vertically by default
        textAlignVertical: "top",
    },
    submitButton: {
        paddingVertical: 16,
        borderRadius: radius.md,
        backgroundColor: colors.accent,
        alignItems: "center",
    },
    submitPressed: {
        backgroundColor: colors.accentPressed,
    },
    submitDisabled: {
        backgroundColor: colors.surfaceRaised,
    },
    submitText: {
        ...labelText,
        color: colors.onAccent,
        fontSize: 18,
    },
    submitTextDisabled: {
        color: colors.textFaint,
    },
    hint: {
        marginTop: -18,
        fontFamily: fonts.body,
        fontSize: 13,
        color: colors.textFaint,
        textAlign: "center",
    },
})
