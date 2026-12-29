import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Picture } from "@/components/Picture";
import { T } from "@/components/T";
import { graha, grahas, nakshatras, rashi, rashis } from "@/lib/content/entities";
import { readable } from "@/lib/layout";
import { space, useThemeColors } from "@/lib/theme";

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function facts(kind: string, id: string): { name: string; en: string; sa: string; intro: string; rows: [string, string][] } | null {
  if (kind === "graha" && grahas.some((g) => g.id === id)) {
    const g = graha(id);
    const rows: [string, string][] = [["Stands for", cap(g.rep)]];
    if (g.rules.length) rows.push(["Rules", g.rules.map((r) => rashi(r).name).join(" and ")]);
    if (g.exalted) rows.push(["Exalted, or strongest, in", rashi(g.exalted).name]);
    if (g.fallen) rows.push(["Struggles in", rashi(g.fallen).name]);
    if (g.vara) rows.push(["Its day", g.vara]);
    rows.push(["Leads a dasha, or life period, of", `${g.years} years`]);
    rows.push(["Its nakshatras", nakshatras.filter((n) => n.lord === id).map((n) => n.name).join(", ")]);
    return { ...g, intro: g.intro, rows };
  }
  if (kind === "rashi" && rashis.some((r) => r.id === id)) {
    const r = rashi(id);
    const nature = { movable: "Movable: it starts things", fixed: "Fixed: it keeps things going", dual: "Dual: it adapts" }[r.nature] ?? r.nature;
    const guests = grahas.filter((g) => g.exalted === id).map((g) => g.name);
    const rows: [string, string][] = [["Element", cap(r.element)], ["Nature", nature], ["Ruled by", graha(r.lord).name]];
    if (guests.length) rows.push(["Exalts", guests.join(", ")]);
    return { ...r, intro: `Sign number ${rashis.indexOf(r) + 1}. Its picture is ${r.rep}.`, rows };
  }
  return null;
}

export default function AboutScreen() {
  const { kind, id } = useLocalSearchParams<{ kind: string; id: string }>();
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const f = facts(kind, id);
  return (
    <>
      <Stack.Screen options={{ headerShown: true, title: f?.name ?? "Not found", headerShadowVisible: false, headerStyle: process.env.EXPO_OS === "ios" ? undefined : { backgroundColor: c.background }, headerTintColor: c.primary, headerTitleStyle: { color: c.foreground }, headerBackTitle: "Back" }} />
      <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ ...readable, padding: space.margin, paddingBottom: insets.bottom + space.group }}>
        {f ? (
          <>
            <View style={{ alignItems: "center" }}>
              <Picture art={id} size={220} label={f.name} />
            </View>
            <View style={{ marginTop: space.margin, marginBottom: space.stack }}>
              <T kind="hero" color={c.primary}>
                {f.sa}
              </T>
              <T kind="title">{cap(f.en)}</T>
            </View>
            <T>{f.intro}</T>
            <View style={{ marginTop: space.group, gap: space.inset }}>
              {f.rows.map(([k, v]) => (
                <View key={k}>
                  <T kind="note" quiet>
                    {k}
                  </T>
                  <T kind="strong">{v}</T>
                </View>
              ))}
            </View>
          </>
        ) : (
          <T>This page isn't in the guide.</T>
        )}
      </ScrollView>
    </>
  );
}
