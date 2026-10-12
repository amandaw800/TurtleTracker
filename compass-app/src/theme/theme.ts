/**
 * App-wide design tokens. "Field instrument" style: dark olive panel, bone text,
 * terracotta only as a signal color, condensed labels, mono numbers, square corners, no shadows.
 * Change values here instead of in individual stylesheets.
 */
export const colors = {
    // Panels
    background: "#1B1F15",      // near-black olive, behind everything
    surface: "#23281C",         // raised panels, inputs, tab bar
    surfaceRaised: "#2C3223",   // pressed / selected rows
    line: "#394030",            // 1px rules and borders
    lineStrong: "#556046",      // borders that need to read (inputs, outlined buttons)

    // Text
    text: "#E9E3D2",            // bone
    textMuted: "#A29D88",
    textFaint: "#6E6B5C",

    // Signal colors
    accent: "#D2693B",          // terracotta: primary actions, north, unread
    accentPressed: "#B3552D",
    onAccent: "#1B1F15",        // dark text on terracotta reads better than light
    signal: "#B4C35F",          // bright olive: target arrow, "tracking" state
    signalDim: "#3A4224",       // signal background tint

    overlay: "rgba(10, 12, 8, 0.7)",
};

/** Corners stay nearly square, like hardware */
export const radius = {
    sm: 2,
    md: 4,
};

/** Font family names, loaded in app/_layout.tsx */
export const fonts = {
    display: "BarlowCondensed_700Bold",     // big headings
    label: "BarlowCondensed_600SemiBold",   // uppercase labels, buttons, tabs
    body: "Barlow_400Regular",
    bodyMedium: "Barlow_500Medium",
    mono: "JetBrainsMono_500Medium",        // numbers: distance, degrees, times, coordinates
    monoBold: "JetBrainsMono_700Bold",
};

/** Uppercase, letter-spaced label style used all over the app */
export const labelText = {
    fontFamily: fonts.label,
    textTransform: "uppercase" as const,
    letterSpacing: 1.4,
};
