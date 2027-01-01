import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, useWindowDimensions, View } from "react-native";

import { Kundli } from "@/components/Kundli";
import { Picture } from "@/components/Picture";
import { Ground } from "@/components/Sky";
import { T } from "@/components/T";
import { SegmentedControl } from "@/components/native";
import { graha, grahas, houses, nakshatras, nakshatraStart, rashis } from "@/lib/content/entities";
import { READABLE_WIDTH } from "@/lib/layout";
import { useTabPadding } from "@/lib/screen";
import { radius, space, useDepth, useThemeColors } from "@/lib/theme";

type Section = "graha" | "rashi" | "bhava" | "star";
type Item = { id: string; name: string; note: string; lead?: number };

const items: Record<Section, Item[]> = {
  graha: grahas.map((g) => ({ id: g.id, name: g.name, note: g.en.replace(/^the /, "") })),
  rashi: rashis.map((r) => ({ id: r.id, name: r.name, note: r.en })),
  bhava: [],
  star: nakshatras.map((n) => ({ id: String(n.n), lead: n.n, name: n.name, note: `${n.symbol[0].toUpperCase()}${n.symbol.slice(1)}. Ruled by ${graha(n.lord).name}, begins at ${nakshatraStart(n.n)}.` })),
};
const intro: Record<Section, string> = {
  graha: "The nine planets that act in a chart.",
  rashi: "The twelve signs, each 30 degrees wide.",
  bhava: "The twelve houses. Tap one to see the part of life it covers.",
  star: "The 27 nakshatras, about one for each night of the Moon's trip.",
};

export default function GuideScreen() {
  const c = useThemeColors();
  const padding = useTabPadding();
  const depth = useDepth();
  const [section, setSection] = useState<Section>("graha");
  const [house, setHouse] = useState(1);
  const width = Math.min(useWindowDimensions().width, READABLE_WIDTH) - space.margin * 2;
  const grid = section === "graha" || section === "rashi";
  const cell = (width - space.item * 2) / 3;
  const h = houses[house - 1];
  return (
    <Ground>
    <FlatList
      key={grid ? "grid" : "list"}
      style={{ flex: 1 }}
      data={items[section]}
      numColumns={grid ? 3 : 1}
      keyExtractor={(i) => i.id}
      columnWrapperStyle={grid ? { gap: space.item } : undefined}
      contentContainerStyle={{ ...padding, paddingHorizontal: space.margin }}
      ListHeaderComponent={
        <View style={{ gap: space.item, marginBottom: space.inset }}>
          <T kind="hero" accessibilityRole="header">
            Guide
          </T>
          <SegmentedControl
            value={section}
            onChange={setSection}
            options={[
              { label: "Grahas", value: "graha" },
              { label: "Rashis", value: "rashi" },
              { label: "Bhavas", value: "bhava" },
              { label: "Stars", value: "star" },
            ]}
          />
          <T>{intro[section]}</T>
          {section === "bhava" ? (
            <View style={{ gap: space.inset }}>
              <View style={{ alignItems: "center" }}>
                <Kundli size={Math.min(width, 380)} mark={house} numbers onPick={setHouse} />
              </View>
              <View accessibilityLiveRegion="polite">
                <T kind="title">{`House ${h.n}, ${h.name}`}</T>
                <T>{h.intro}</T>
              </View>
            </View>
          ) : null}
        </View>
      }
      renderItem={({ item }) =>
        grid ? (
          <Pressable accessibilityRole="button" accessibilityLabel={`${item.name}, ${item.note}`} onPress={() => router.push(`/about/${section as "graha" | "rashi"}/${item.id}`)} style={{ width: cell, alignItems: "center", marginBottom: space.item, paddingVertical: space.item, paddingHorizontal: space.inline, backgroundColor: c.card, borderRadius: radius.card, ...depth }} className="active:opacity-70">
            <Picture art={item.id} size={Math.min(cell - 20, 120)} />
            <T kind="strong" style={{ marginTop: 6, textAlign: "center" }}>
              {item.name}
            </T>
            <T kind="note" quiet style={{ textAlign: "center" }}>
              {item.note}
            </T>
          </Pressable>
        ) : (
          <View style={{ flexDirection: "row", gap: space.item, paddingVertical: 10 }}>
            <T kind="title" color={c.primary} style={{ width: 36 }}>
              {item.lead}
            </T>
            <View style={{ flex: 1 }}>
              <T kind="strong">{item.name}</T>
              <T kind="note" quiet>
                {item.note}
              </T>
            </View>
          </View>
        )
      }
    />
    </Ground>
  );
}
