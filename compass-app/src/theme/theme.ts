/**
 * App-wide design tokens: light gray background, white cards, green for actions, pink for the target,
 * Rubik for all text, soft corners, no shadows.
 * Change values here instead of in individual stylesheets.
 */
export const colors = {
    // Panels: light gray with white cards, like iOS settings
    background: "#F2F2F7",      // behind everything
    surface: "#FFFFFF",         // raised panels, inputs, tab bar
    surfaceRaised: "#E8E8ED",   // pressed / selected rows
    line: "#E1E1E6",            // 1px rules and borders
    lineStrong: "#C9C9D0",      // borders that need to read (inputs, outlined buttons)

    // Text
    text: "#111114",
    textMuted: "#6C6C72",
    textFaint: "#8E8E93",

    // Signal colors
    accent: "#13A05B",          // turtle green: primary actions, north, unread
    accentPressed: "#0E8A4D",
    onAccent: "#FFFFFF",
    signal: "#E8457A",          // pink: target arrow, "tracking" state
    signalDim: "#FBE3EB",       // signal background tint

    overlay: "rgba(17, 17, 20, 0.45)",
};

/** Soft, rounded corners */
export const radius = {
    sm: 8,
    md: 14,
};

/** Font family names, loaded in app/_layout.tsx */
export const fonts = {
    display: "Rubik_700Bold",               // big headings and the compass letters
    label: "Rubik_600SemiBold",             // labels, buttons, tabs
    body: "Rubik_400Regular",
    bodyMedium: "Rubik_500Medium",
    number: "Rubik_500Medium",              // distance, degrees, times, coordinates
    numberBold: "Rubik_700Bold",
};

/** Label style used all over the app: semibold, normal case */
export const labelText = {
    fontFamily: fonts.label,
};
