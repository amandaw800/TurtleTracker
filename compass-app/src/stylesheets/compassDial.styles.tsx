import { StyleSheet } from "react-native";
import { colors, fonts } from "@/theme/theme";

export const DIAL_SIZE = 300;
export const DIAL_BORDER = 1;
/** Space inside the border. Absolutely positioned children are placed within this */
export const DIAL_INNER = DIAL_SIZE - 2 * DIAL_BORDER;
export const LABEL_SIZE = 36;
/** Where the arrow's tip sits, measured down from the top of the dial */
export const ARROW_TOP = 72;

export const styles = StyleSheet.create({
    wrapper: {
        width: DIAL_SIZE,
        height: DIAL_SIZE,
        alignSelf: "center",
        marginTop: 12,
    },
    // Fixed line at the top: "the way your phone is pointing" (a lubber line on a real compass)
    lubberLine: {
        position: "absolute",
        top: -10,
        left: DIAL_SIZE / 2 - 1.5,
        width: 3,
        height: 30,
        backgroundColor: colors.text,
        zIndex: 1,
    },
    dial: {
        width: DIAL_SIZE,
        height: DIAL_SIZE,
        borderRadius: DIAL_SIZE / 2,
        borderWidth: DIAL_BORDER,
        borderColor: colors.line,
        backgroundColor: colors.surface,
    },
    // Each tick sits in its own full-size layer rotated around the center
    tickLayer: {
        position: "absolute",
        width: DIAL_INNER,
        height: DIAL_INNER,
        alignItems: "center",
    },
    tickMinor: {
        width: 1,
        height: 8,
        backgroundColor: colors.lineStrong,
    },
    tickMajor: {
        width: 2,
        height: 14,
        backgroundColor: colors.textMuted,
    },
    tickCardinal: {
        width: 2,
        height: 18,
        backgroundColor: colors.text,
    },
    tickNorth: {
        width: 3,
        height: 18,
        backgroundColor: colors.accent,
    },
    label: {
        position: "absolute",
        width: LABEL_SIZE,
        height: LABEL_SIZE,
        textAlign: "center",
        lineHeight: LABEL_SIZE,
    },
    cardinalLabel: {
        fontFamily: fonts.display,
        fontSize: 24,
        color: colors.text,
    },
    degreeLabel: {
        fontFamily: fonts.number,
        fontSize: 11,
        color: colors.textFaint,
    },
    northLabel: {
        color: colors.accent,
    },
    arrowLayer: {
        position: "absolute",
        width: DIAL_INNER,
        height: DIAL_INNER,
        alignItems: "center",
    },
    arrowHead: {
        marginTop: ARROW_TOP - 8,
        marginBottom: -12,
    },
    arrowShaft: {
        width: 3,
        // Runs from just under the arrowhead to the center of the dial
        height: DIAL_INNER / 2 - ARROW_TOP - 16,
        backgroundColor: colors.signal,
    },
    centerPivot: {
        position: "absolute",
        top: DIAL_INNER / 2 - 7,
        left: DIAL_INNER / 2 - 7,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: colors.background,
        borderWidth: 2,
        borderColor: colors.text,
    },
})
