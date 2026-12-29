import { Image } from "expo-image";
import { View } from "react-native";

import { pictures } from "@/lib/art";
import { rashis } from "@/lib/content/entities";

import { Kundli } from "./Kundli";

const signs = new Set(rashis.map((r) => r.id));

/** Any picture by its name; "h7" draws the chart with house 7 marked. Signs sit on their own paper seal. */
export function Picture({ art, size, label }: { art: string; size: number; label?: string }) {
  if (/^h\d+$/.test(art)) return <Kundli size={size} mark={Number(art.slice(1))} label={label} />;
  const img = (s: number) => (
    <Image source={pictures[art] as number} style={{ width: s, height: s }} contentFit="contain" accessible={!!label} accessibilityLabel={label} />
  );
  if (!signs.has(art)) return img(size);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: "#fff3d6", borderWidth: Math.max(2, size * 0.025), borderColor: "#5a0f1c", alignItems: "center", justifyContent: "center" }}>
      {img(size * 0.7)}
    </View>
  );
}
