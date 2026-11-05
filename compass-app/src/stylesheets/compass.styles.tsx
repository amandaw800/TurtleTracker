import { StyleSheet } from "react-native";
import { colors, fonts, labelText } from "@/theme/theme";

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    // flexGrow + justifyContent centers everything vertically when it fits on screen
    container: {
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
        paddingVertical: 20,
        gap: 24,
    },
    // Full width with centered text, so lines that change length are never clipped
    header: {
        alignSelf: "stretch",
        gap: 2,
    },
    distance: {
        fontFamily: fonts.numberBold,
        fontSize: 64,
        // Rubik is tall; a tighter line height clips the tops and bottoms of the digits
        lineHeight: 78,
        color: colors.text,
        textAlign: "center",
        // Same-width digits, so the number doesn't jiggle as it counts down
        fontVariant: ["tabular-nums"],
    },
    distanceUnit: {
        ...labelText,
        fontSize: 22,
        color: colors.textMuted,
    },
    status: {
        ...labelText,
        fontSize: 16,
        lineHeight: 22,
        color: colors.textMuted,
        textAlign: "center",
    },
    closeStatus: {
        color: colors.signal,
    },
    readouts: {
        width: "100%",
        maxWidth: 400,
        flexDirection: "row",
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.line,
    },
    readout: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 10,
        gap: 2,
    },
    readoutDivider: {
        borderLeftWidth: 1,
        borderLeftColor: colors.line,
    },
    readoutLabel: {
        ...labelText,
        fontSize: 11,
        lineHeight: 14,
        color: colors.textFaint,
    },
    readoutValue: {
        fontFamily: fonts.number,
        fontVariant: ["tabular-nums"],
        fontSize: 14,
        lineHeight: 18,
        color: colors.text,
    },
    coordinates: {
        fontFamily: fonts.number,
        fontSize: 11,
        lineHeight: 14,
        color: colors.textFaint,
        marginTop: -12,
    },
})
