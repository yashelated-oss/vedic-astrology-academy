import { router } from "expo-router";
import { ScrollView, View } from "react-native";

import { Block, BlockButton } from "@/components/Block";
import { Picture } from "@/components/Picture";
import { Ground } from "@/components/Sky";
import { T } from "@/components/T";
import { useTabPadding } from "@/lib/screen";
import { useProgress } from "@/lib/store";
import { space } from "@/lib/theme";

const topics = [
  { id: "grahas", title: "Grahas", about: "The nine planets", art: "guru" },
  { id: "rashis", title: "Rashis", about: "The twelve signs", art: "simha" },
  { id: "houses", title: "Bhavas", about: "The twelve houses", art: "h1" },
  { id: "stars", title: "Nakshatras", about: "The Moon's 27 stars", art: "chandra" },
];

export default function ReviseScreen() {
  const padding = useTabPadding();
  const count = useProgress().mistakes.length;
  return (
    <Ground>
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ ...padding, paddingHorizontal: space.margin }}>
      <T kind="hero" accessibilityRole="header">
        Revise
      </T>
      <View style={{ flexDirection: "row", alignItems: "center", gap: space.item, marginTop: space.stack }}>
        <T style={{ flex: 1 }}>
          {count === 0 ? "Nothing to go over right now. Questions you miss in a lesson wait here." : count === 1 ? "One question is waiting for a second try." : `${count} questions are waiting for a second try.`}
        </T>
        <Picture art="gaju" size={128} />
      </View>
      {count > 0 ? (
        <View style={{ marginTop: space.inset }}>
          <BlockButton title={count === 1 ? "Try it again" : "Go over them"} onPress={() => router.push("/lesson/revise")} />
        </View>
      ) : null}
      <T kind="title" accessibilityRole="header" style={{ marginTop: space.group, marginBottom: space.item }}>
        Eight quick questions
      </T>
      <View style={{ gap: space.item }}>
        {topics.map((t) => (
          <Block key={t.id} label={`${t.title}. ${t.about}`} onPress={() => router.push(`/lesson/drill-${t.id}`)} style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-start", gap: space.inset, padding: space.item }}>
            <View style={{ width: 60, alignItems: "center" }}>
              <Picture art={t.art} size={t.art === "h1" ? 50 : 60} />
            </View>
            <View style={{ flex: 1 }}>
              <T kind="strong">{t.title}</T>
              <T kind="note" quiet>
                {t.about}
              </T>
            </View>
          </Block>
        ))}
      </View>
    </ScrollView>
    </Ground>
  );
}
