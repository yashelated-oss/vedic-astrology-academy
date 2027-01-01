import { LinearGradient } from "expo-linear-gradient";
import { type ReactNode, useId } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";

import { useAppColorScheme, useThemeColors, useTones } from "@/lib/theme";

const gradId = (id: string) => `g${id.replace(/[^a-zA-Z0-9]/g, "")}`;

// The same scatter of stars every time, so the night sky does not jump between screens.
const stars = (() => {
  let s = 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 54 }, () => ({ x: r(), y: r() * r(), size: 0.6 + r() * 1.3, a: 0.35 + r() * 0.65 }));
})();

/**
 * The ground of every screen: a dawn sky by day, a starry night in the dark look. It goes after the scroll view,
 * so the scroll view stays the screen's first child, and sits behind it.
 */
export function Sky() {
  const c = useThemeColors();
  const t = useTones();
  const dark = useAppColorScheme() === "dark";
  const { width, height } = useWindowDimensions();
  const id = gradId(useId());
  return (
    <View style={[StyleSheet.absoluteFill, { zIndex: -1, pointerEvents: "none" }]}>
      <LinearGradient colors={[t.skyTop, c.background, t.skyBottom]} locations={[0, dark ? 0.62 : 0.42, 1]} style={StyleSheet.absoluteFill} />
      <Svg width={width} height={height} style={{ position: "absolute" }}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={t.glow} stopOpacity={dark ? 0.22 : 0.75} />
            <Stop offset="0.5" stopColor={t.glow} stopOpacity={dark ? 0.08 : 0.28} />
            <Stop offset="1" stopColor={t.glow} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={width - 64} cy={96} r={250} fill={`url(#${id})`} />
        {dark ? stars.map((s, i) => <Circle key={i} cx={s.x * width} cy={s.y * height * 0.8} r={s.size} fill={t.star} fillOpacity={s.a} />) : null}
      </Svg>
    </View>
  );
}

/** A screen's ground with the sky behind its content. */
export function Ground({ children }: { children: ReactNode }) {
  return (
    <View className="flex-1 bg-background">
      {children}
      <Sky />
    </View>
  );
}

/** A soft glow behind a picture, as if it were lit from within. */
export function Halo({ size, children, strong }: { size: number; children?: ReactNode; strong?: boolean }) {
  const t = useTones();
  const dark = useAppColorScheme() === "dark";
  const id = gradId(useId());
  const peak = (dark ? 0.34 : 0.9) * (strong ? 1 : 0.8);
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={{ position: "absolute" }}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={t.glow} stopOpacity={peak} />
            <Stop offset="0.6" stopColor={t.glow} stopOpacity={peak * 0.45} />
            <Stop offset="1" stopColor={t.glow} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${id})`} />
      </Svg>
      {children}
    </View>
  );
}
