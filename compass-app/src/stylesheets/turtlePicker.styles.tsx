import { StyleSheet } from "react-native";
import { colors, fonts, labelText, radius } from "@/theme/theme";

export const styles = StyleSheet.create({
    field: {
        width: "100%",
        maxWidth: 400,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.lineStrong,
        backgroundColor: colors.surface,
    },
    fieldPressed: {
        backgroundColor: colors.surfaceRaised,
    },
    fieldTextBox: {
        flex: 1,
        gap: 1,
    },
    fieldLabel: {
        ...labelText,
        fontSize: 11,
        lineHeight: 14,
        color: colors.textFaint,
    },
    fieldValue: {
        fontFamily: fonts.bodyMedium,
        fontSize: 16,
        lineHeight: 21,
        color: colors.text,
    },
    backdrop: {
        flex: 1,
        backgroundColor: colors.overlay,
    },
    sheet: {
        maxHeight: "60%",
        borderTopWidth: 1,
        borderTopColor: colors.lineStrong,
        backgroundColor: colors.surface,
    },
    sheetTitle: {
        ...labelText,
        fontSize: 13,
        lineHeight: 17,
        color: colors.textMuted,
        paddingHorizontal: 20,
        paddingVertical: 14,
    },
    option: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: colors.line,
    },
    optionSelected: {
        backgroundColor: colors.signalDim,
    },
    optionTextBox: {
        flex: 1,
        gap: 3,
    },
    optionTitle: {
        fontFamily: fonts.bodyMedium,
        fontSize: 16,
        lineHeight: 21,
        color: colors.text,
    },
    optionSubtitle: {
        fontFamily: fonts.number,
        fontSize: 12,
        lineHeight: 16,
        color: colors.textMuted,
    },
})
