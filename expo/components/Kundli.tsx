import { Pressable, View } from "react-native";
import Svg, { G, Path, Rect } from "react-native-svg";

import { houses } from "@/lib/content/entities";
import { useThemeColors, useTones } from "@/lib/theme";

import { T } from "./T";

// The North Indian chart on a square of side 4: house 1 at the top middle, the rest anticlockwise.
const shapes: [number, number][][] = [
  [[2, 0], [3, 1], [2, 2], [1, 1]],
  [[0, 0], [2, 0], [1, 1]],
  [[0, 0], [1, 1], [0, 2]],
  [[0, 2], [1, 1], [2, 2], [1, 3]],
  [[0, 2], [1, 3], [0, 4]],
  [[0, 4], [1, 3], [2, 4]],
  [[2, 4], [1, 3], [2, 2], [3, 3]],
  [[2, 4], [3, 3], [4, 4]],
  [[4, 4], [3, 3], [4, 2]],
  [[4, 2], [3, 3], [2, 2], [3, 1]],
  [[4, 2], [3, 1], [4, 0]],
  [[4, 0], [3, 1], [2, 0]],
];
const centre = (i: number) => {
  const s = shapes[i];
  return { x: s.reduce((a, p) => a + p[0], 0) / s.length, y: s.reduce((a, p) => a + p[1], 0) / s.length };
};

type Props = {
  size: number;
  /** How full each house is, 0 to 1. */
  fill?: number[];
  /** One house in kumkum red, 1 to 12. */
  mark?: number;
  /** One house in teal: the right answer. */
  right?: number;
  numbers?: boolean;
  onPick?: (n: number) => void;
  label?: string;
};

export function Kundli({ size, fill, mark, right, numbers, onPick, label }: Props) {
  const c = useThemeColors();
  const t = useTones();
  const u = (size - 4) / 4;
  const line = size > 100 ? 2.5 : 1.75;
  const hit = Math.max(44, size * 0.2);
  const tone = (n: number) => (right === n ? t.teal : mark === n ? c.primary : null);
  return (
    <View style={{ width: size, height: size }} accessible={!onPick} accessibilityRole={onPick ? undefined : "image"} accessibilityLabel={onPick ? undefined : label}>
      <Svg width={size} height={size}>
        <G x={2} y={2}>
          <Rect width={u * 4} height={u * 4} fill={c.card} stroke={c.foreground} strokeWidth={line} rx={size > 100 ? 6 : 3} />
          {shapes.map((s, i) => {
            const n = i + 1;
            const solid = tone(n);
            const part = fill?.[i] ?? 0;
            return (
              <Path
                key={n}
                d={`M${s.map(([x, y]) => `${x * u} ${y * u}`).join("L")}Z`}
                fill={solid ?? (part > 0 ? c.primary : c.card)}
                fillOpacity={solid || part === 0 || part === 1 ? 1 : 0.15 + part * 0.55}
                stroke={c.foreground}
                strokeWidth={line}
                strokeLinejoin="round"
              />
            );
          })}
        </G>
      </Svg>
      {numbers || onPick
        ? shapes.map((_, i) => {
            const n = i + 1;
            const at = centre(i);
            const on = tone(n) || fill?.[i] === 1;
            const box = { position: "absolute" as const, left: 2 + at.x * u - hit / 2, top: 2 + at.y * u - hit / 2, width: hit, height: hit, alignItems: "center" as const, justifyContent: "center" as const };
            const text = numbers ? (
              <T kind="note" color={on ? (right === n ? t.onTeal : c.primaryForeground) : c.cardForeground}>
                {n}
              </T>
            ) : null;
            return onPick ? (
              <Pressable key={n} accessibilityRole="button" accessibilityLabel={numbers ? `House ${n}, ${houses[i].name}` : `Chart position ${n}`} onPress={() => onPick(n)} style={box} className="active:opacity-60">
                {text}
              </Pressable>
            ) : (
              <View key={n} style={box} pointerEvents="none">
                {text}
              </View>
            );
          })
        : null}
    </View>
  );
}
