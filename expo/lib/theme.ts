import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet, type ViewStyle } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
// Idea: a janam patri, the birth chart written in kumkum red on turmeric paper and tied with red thread.
// Type: Yatra One and Mukta. Motion: things are stamped, like a printing block.
export const palette = {
  light: {
    background: "#f8b82c",
    foreground: "#3a0a14",
    card: "#fffdf7",
    cardForeground: "#3a0a14",
    primary: "#a8102b",
    primaryForeground: "#ffffff",
    secondary: "#eba823",
    secondaryForeground: "#3a0a14",
    muted: "#eba823",
    mutedForeground: "#6b2a1a",
    destructive: "#8e0f22",
    destructiveForeground: "#ffffff",
    border: "#d99a1c",
    input: "#fffdf7",
  },
  dark: {
    background: "#24090f",
    foreground: "#ffe9b8",
    card: "#3d151e",
    cardForeground: "#ffe9b8",
    primary: "#f8b82c",
    primaryForeground: "#3a0a14",
    secondary: "#3f1820",
    secondaryForeground: "#ffe9b8",
    muted: "#3f1820",
    mutedForeground: "#d9a98a",
    destructive: "#ff8a7a",
    destructiveForeground: "#3a0a14",
    border: "#532630",
    input: "#3d151e",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};

// Tones only this app needs: block edges, the "right answer" teal, the thread.
const tones = {
  light: { cardEdge: "#c98a12", primaryEdge: "#6e0619", teal: "#0a5a50", tealEdge: "#053a33", onTeal: "#ffffff", ink: "#3a0a14", inkEdge: "#1c0308", onInk: "#ffd98a", strand: "#f8b82c", skyTop: "#fdd873", skyBottom: "#f29a26", glow: "#fff7dc", star: "#fff7dc", ring: "rgba(58,10,20,0.08)", shade: "rgba(58,10,20,0.16)" },
  dark: { cardEdge: "#140307", primaryEdge: "#b0780d", teal: "#4cc0a6", tealEdge: "#23806c", onTeal: "#0c2a24", ink: "#ffe9b8", inkEdge: "#c9a765", onInk: "#3a0a14", strand: "#24090f", skyTop: "#1b1442", skyBottom: "#3a1016", glow: "#f8b82c", star: "#ffe9b8", ring: "rgba(255,255,255,0.10)", shade: "" },
} as const;
export function useTones() {
  return tones[useAppColorScheme()];
}

/** Depth for a resting surface: a faint ring with a soft shadow by day, a ring of light alone at night. */
export function useDepth(): ViewStyle {
  const t = useTones();
  return { borderWidth: hairline, borderColor: t.ring, ...(t.shade ? { boxShadow: `0 1px 2px ${t.shade}, 0 8px 20px ${t.shade}` } : null) };
}

export const fonts = { display: "YatraOne_400Regular", body: "Mukta_400Regular", semi: "Mukta_600SemiBold", bold: "Mukta_700Bold" } as const;
