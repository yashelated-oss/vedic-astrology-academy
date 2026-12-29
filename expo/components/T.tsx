import { Text, type TextProps, type TextStyle } from "react-native";

import { fonts, useThemeColors } from "@/lib/theme";

const kinds = {
  hero: { fontFamily: fonts.display, fontSize: 34, lineHeight: 44 },
  title: { fontFamily: fonts.display, fontSize: 22, lineHeight: 30 },
  strong: { fontFamily: fonts.bold, fontSize: 17, lineHeight: 24 },
  body: { fontFamily: fonts.body, fontSize: 17, lineHeight: 25 },
  note: { fontFamily: fonts.semi, fontSize: 15, lineHeight: 21 },
} satisfies Record<string, TextStyle>;

/** The app's lettering. The weight is part of the font file, so never add fontWeight. */
export function T({ kind = "body", quiet, color, style, ...rest }: TextProps & { kind?: keyof typeof kinds; quiet?: boolean; color?: string }) {
  const c = useThemeColors();
  return <Text {...rest} style={[kinds[kind], { color: color ?? (quiet ? c.mutedForeground : c.foreground) }, style]} />;
}
