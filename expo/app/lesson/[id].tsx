import { router, Stack, useLocalSearchParams } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { AccessibilityInfo, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BlockButton } from "@/components/Block";
import { Kundli } from "@/components/Kundli";
import { Picture } from "@/components/Picture";
import { Halo, Sky } from "@/components/Sky";
import { T } from "@/components/T";
import { StepView } from "@/components/lesson/StepView";
import { NotificationPrimer } from "@/components/os/NotificationPrimer";
import { chapterOf, drill, lessonById, type Step, type Topic } from "@/lib/content/course";
import { impact, success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { advance, finishLesson, finishRevision, houseFill, LESSON_XP, lessonXp, mistakeStep, nextLesson, PERFECT_XP, startSession, streak } from "@/lib/progress";
import { getProgress, update, useProgress } from "@/lib/store";
import { symbolProps } from "@/lib/symbols";
import { radius, space, useThemeColors, useTones } from "@/lib/theme";

type Plan = { steps: Step[]; keys?: string[] };

function planFor(id: string): Plan {
  if (id === "revise") {
    const keys = getProgress().mistakes.filter((k) => mistakeStep(k)).slice(0, 10);
    return { steps: keys.map((k) => mistakeStep(k)!), keys };
  }
  if (id.startsWith("drill-")) {
    const topic = id.slice(6) as Topic;
    return ["grahas", "rashis", "houses", "stars"].includes(topic) ? { steps: drill(topic, Math.random) } : { steps: [] };
  }
  return { steps: lessonById(id)?.steps ?? [] };
}

const leave = () => (router.canGoBack() ? router.back() : router.replace("/"));

export default function LessonRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <LessonPlayer key={id} id={id} />
    </>
  );
}

function LessonPlayer({ id }: { id: string }) {
  const c = useThemeColors();
  const t = useTones();
  const insets = useSafeAreaInsets();
  const [plan] = useState(() => planFor(id));
  const isLesson = !!lessonById(id);
  const [s, setS] = useState(() => {
    const d = getProgress().draft;
    return d?.id === id && d.queue[d.pos] !== undefined && d.queue.every((i) => i < plan.steps.length) ? { queue: d.queue, pos: d.pos, missed: d.missed } : startSession(plan.steps);
  });
  const [result, setResult] = useState<boolean | null>(null);
  const step = plan.steps[s.queue[s.pos]];

  if (plan.steps.length === 0)
    return (
      <View className="flex-1 bg-background" style={{ padding: space.margin, paddingTop: insets.top + space.pause, gap: space.margin }}>
        <T kind="title">There are no questions here</T>
        <BlockButton title="Back to the path" onPress={() => router.replace("/")} />
        <Sky />
      </View>
    );
  if (!step) return <Ending id={id} missed={s.missed} />;

  const answer = (right: boolean) => {
    if (result !== null) return;
    setResult(right);
    if (right) tick();
    else impact();
    AccessibilityInfo.announceForAccessibility(`${right ? "Right" : "Not quite"}. ${"why" in step ? step.why : ""}`);
  };
  const forward = () => {
    const next = advance(s, result !== false);
    setS(next);
    setResult(null);
    if (next.pos < next.queue.length) {
      if (isLesson) update((p) => ({ ...p, draft: { id, ...next } }));
      return;
    }
    success();
    const now = new Date();
    if (isLesson) update((p) => finishLesson(p, id, next.missed, now));
    else update((p) => finishRevision(p, (plan.keys ?? []).filter((_, i) => !next.missed.includes(i)), now));
  };

  const teaching = step.t === "teach";
  const back = result === false;
  const panel = result === null ? null : result ? { bg: t.teal, text: t.onTeal, word: "Right" } : { bg: t.ink, text: t.onInk, word: "Not quite" };
  return (
    <View className="flex-1 bg-background">
      <View style={{ ...readable, flexDirection: "row", alignItems: "center", gap: space.stack, paddingTop: insets.top + space.stack, paddingHorizontal: space.item, paddingRight: space.margin }}>
        <Pressable accessibilityRole="button" accessibilityLabel={isLesson ? "Close, your place is kept" : "Close"} onPress={leave} style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }} className="active:opacity-60">
          <SymbolView {...symbolProps("xmark", { weight: "bold" })} size={24} tintColor={c.foreground} />
        </Pressable>
        <View accessible accessibilityRole="progressbar" accessibilityLabel="Lesson progress" accessibilityValue={{ min: 0, max: s.queue.length, now: s.pos }} style={{ flex: 1, height: 14, borderRadius: 7, backgroundColor: t.cardEdge, overflow: "hidden" }}>
          <View style={{ width: `${Math.max(4, (s.pos / s.queue.length) * 100)}%`, height: 14, borderRadius: 7, backgroundColor: c.primary }} />
        </View>
      </View>
      <ScrollView key={s.pos} style={{ flex: 1 }} contentContainerStyle={{ ...readable, flexGrow: 1, padding: space.margin, paddingTop: space.margin }}>
        <StepView step={step} answered={result !== null} onAnswer={answer} />
      </ScrollView>
      <View style={{ backgroundColor: panel?.bg, borderTopLeftRadius: radius.hero, borderTopRightRadius: radius.hero, paddingTop: panel ? space.margin : 0, paddingBottom: insets.bottom + space.inset }}>
        <View style={{ ...readable, paddingHorizontal: space.margin, gap: space.item }}>
          {panel ? (
            <View>
              <T kind="title" color={panel.text}>
                {panel.word}
              </T>
              <T color={panel.text}>{`${"why" in step ? step.why : result ? "All matched." : "All matched, after a few slips."}${back ? " This one comes back at the end." : ""}`}</T>
            </View>
          ) : null}
          {teaching || panel ? <BlockButton title={teaching ? "Got it" : "Continue"} tone={panel ? "card" : "primary"} onPress={forward} /> : null}
        </View>
      </View>
      <Sky />
    </View>
  );
}

function Ending({ id, missed }: { id: string; missed: number[] }) {
  const insets = useSafeAreaInsets();
  const p = useProgress();
  const chapter = chapterOf(id);
  const next = nextLesson(p);
  const run = streak(p.days, new Date());
  const lit = chapter && houseFill(p)[chapter.n - 1] === 1;
  const count = chapter ? chapter.lessons.filter((l) => p.done[l.id]).length : 0;
  const perfect = missed.length === 0;
  const xp = chapter ? lessonXp(missed.length) : LESSON_XP;
  return (
    <View className="flex-1 bg-background">
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ ...readable, padding: space.margin, paddingTop: insets.top + space.margin }}>
        <T kind="title">Jyoti</T>
        <View style={{ alignItems: "center", marginVertical: space.margin }}>
          {chapter ? (
            <Halo size={330} strong>
              <Kundli size={260} fill={houseFill(p)} label="Your chart so far" />
            </Halo>
          ) : null}
          <View style={{ marginTop: chapter ? -118 : 0, alignSelf: chapter ? "flex-end" : "center" }}>
            <Picture art="joy" size={chapter ? 168 : 260} />
          </View>
        </View>
        <T kind="hero" accessibilityRole="header">
          {!chapter ? "Well revised" : lit ? `House ${chapter.n} is lit` : `House ${chapter.n} glows brighter`}
        </T>
        <T style={{ marginTop: space.stack }}>
          {`${chapter && !lit ? `${count} of ${chapter.lessons.length} lessons done in ${chapter.title}. ` : ""}You earned ${xp} XP${chapter && perfect ? `, with ${PERFECT_XP} extra for a perfect lesson` : ""}. ${run === 1 ? "Your streak starts today." : `That makes ${run} days in a row.`}`}
        </T>
      </ScrollView>
      <View style={{ ...readable, paddingHorizontal: space.margin, paddingBottom: insets.bottom + space.inset, gap: space.item }}>
        {chapter && next ? <BlockButton title={`Next: ${next.title}`} onPress={() => router.replace(`/lesson/${next.id}`)} /> : null}
        <BlockButton title="Done" tone={chapter && next ? "card" : "primary"} onPress={leave} />
      </View>
      <Sky />
      <NotificationPrimer when={!!chapter} symbol="bell.fill" title="A nudge each evening?" body="Jyoti can remind you of your next lesson at 7 pm, and stays quiet on days you've already learned. You can change the time in You." onAnswer={(on) => update((s) => ({ ...s, reminder: { ...s.reminder, on } }))} />
    </View>
  );
}
