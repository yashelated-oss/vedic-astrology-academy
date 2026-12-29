import type { ReactNode } from "react";
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { radius, useThemeColors, useTones } from "@/lib/theme";

import { T } from "./T";

const EDGE = 5;
export type Tone = "card" | "primary" | "teal" | "ink";

export function useBlockTone(tone: Tone) {
  const c = useThemeColors();
  const t = useTones();
  return {
    card: { face: c.card, edge: t.cardEdge, text: c.cardForeground },
    primary: { face: c.primary, edge: t.primaryEdge, text: c.primaryForeground },
    teal: { face: t.teal, edge: t.tealEdge, text: t.onTeal },
    ink: { face: t.ink, edge: t.inkEdge, text: t.onInk },
  }[tone];
}

type Props = {
  tone?: Tone;
  onPress?: () => void;
  disabled?: boolean;
  label?: string;
  selected?: boolean;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  round?: number;
};

/** A printing block: a face on a darker edge. Pressing it stamps the face down onto the paper. */
export function Block({ tone = "card", onPress, disabled, label, selected, children, style, round = radius.control }: Props) {
  const c = useBlockTone(tone);
  return (
    <View style={{ backgroundColor: c.edge, borderRadius: round, paddingBottom: EDGE }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: !!disabled, selected }}
        disabled={disabled}
        onPress={onPress}
        className="active:translate-y-[5px]"
        style={StyleSheet.flatten([{ backgroundColor: c.face, borderRadius: round, minHeight: 52, justifyContent: "center" }, style])}
      >
        {children}
      </Pressable>
    </View>
  );
}

export function BlockButton({ title, tone = "primary", onPress, disabled }: { title: string; tone?: Tone; onPress: () => void; disabled?: boolean }) {
  const c = useBlockTone(tone);
  return (
    <Block tone={tone} onPress={onPress} disabled={disabled} label={title} style={{ alignItems: "center", paddingHorizontal: 16 }}>
      <T kind="strong" color={c.text}>
        {title}
      </T>
    </Block>
  );
}
