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
        gap: 20,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 12,
    },
    name: {
        fontFamily: fonts.display,
        fontSize: 26,
        lineHeight: 32,
        color: colors.text,
    },
    meta: {
        flexShrink: 1,
        fontFamily: fonts.number,
        fontSize: 13,
        lineHeight: 17,
        color: colors.textMuted,
        textAlign: "right",
    },
    photoBlock: {
        gap: 6,
    },
    // Same 4:5 shape as the photo, so the detection box lines up
    photoFrame: {
        width: "100%",
        aspectRatio: 4 / 5,
        borderRadius: radius.md,
        overflow: "hidden",
        backgroundColor: colors.surfaceRaised,
    },
    photo: {
        width: "100%",
        height: "100%",
    },
    detectionBox: {
        position: "absolute",
        borderWidth: 2,
        borderColor: colors.signal,
        borderRadius: 4,
    },
    // Sits on top of the box's top-left corner
    detectionLabel: {
        position: "absolute",
        bottom: "100%",
        left: -2,
        marginBottom: 2,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        backgroundColor: colors.signal,
    },
    detectionLabelText: {
        fontFamily: fonts.numberBold,
        fontSize: 12,
        lineHeight: 16,
        color: colors.onAccent,
    },
    droneTag: {
        position: "absolute",
        top: 10,
        right: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: radius.sm,
        backgroundColor: colors.overlay,
    },
    droneTagText: {
        ...labelText,
        fontSize: 11,
        lineHeight: 14,
        color: colors.onAccent,
    },
    credit: {
        fontFamily: fonts.body,
        fontSize: 11,
        lineHeight: 14,
        color: colors.textFaint,
    },
    noPhoto: {
        paddingVertical: 32,
        alignItems: "center",
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.line,
    },
    questionTitle: {
        fontFamily: fonts.display,
        fontSize: 28,
        lineHeight: 34,
        color: colors.text,
        textAlign: "center",
    },
    buttons: {
        gap: 10,
    },
    primaryButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 16,
        borderRadius: radius.md,
        backgroundColor: colors.accent,
    },
    primaryButtonPressed: {
        backgroundColor: colors.accentPressed,
    },
    primaryButtonText: {
        ...labelText,
        fontSize: 17,
        lineHeight: 22,
        color: colors.onAccent,
    },
    secondaryButton: {
        alignItems: "center",
        paddingVertical: 14,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.lineStrong,
    },
    secondaryButtonPressed: {
        backgroundColor: colors.surfaceRaised,
    },
    secondaryButtonText: {
        ...labelText,
        fontSize: 15,
        lineHeight: 20,
        color: colors.text,
    },
    missingTitle: {
        ...labelText,
        fontSize: 20,
        lineHeight: 26,
        color: colors.text,
        paddingTop: 24,
    },
    missingText: {
        fontFamily: fonts.body,
        fontSize: 15,
        lineHeight: 20,
        color: colors.textFaint,
    },
});
