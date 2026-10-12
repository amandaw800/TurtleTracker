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
    header: {
        alignItems: "center",
        gap: 2,
    },
    distanceRow: {
        flexDirection: "row",
        alignItems: "baseline",
        gap: 6,
    },
    distance: {
        fontFamily: fonts.monoBold,
        fontSize: 64,
        lineHeight: 70,
        color: colors.text,
        letterSpacing: -2,
    },
    distanceUnit: {
        ...labelText,
        fontSize: 22,
        color: colors.textMuted,
    },
    status: {
        ...labelText,
        fontSize: 16,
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
        color: colors.textFaint,
    },
    readoutValue: {
        fontFamily: fonts.mono,
        fontSize: 14,
        color: colors.text,
    },
    coordinates: {
        fontFamily: fonts.mono,
        fontSize: 11,
        color: colors.textFaint,
        marginTop: -12,
    },
})
