import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useRef, useState } from "react";
import { Pressable, ScrollView, type ScrollViewInstance, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { Block, useBlockTone } from "@/components/Block";
import { Kundli } from "@/components/Kundli";
import { Picture } from "@/components/Picture";
import { Ground, Halo } from "@/components/Sky";
import { T } from "@/components/T";
import { useNow } from "@/components/native";
import { DisplayText } from "@/components/ui/DisplayText";
import { useToast } from "@/components/ui/Toast";
import { type Chapter, chapters, type Lesson } from "@/lib/content/course";
import { dayLord, weekdays } from "@/lib/content/entities";
import { dayKey, houseFill, isOpen, nextLesson, streak } from "@/lib/progress";
import { useTabPadding } from "@/lib/screen";
import { useProgress } from "@/lib/store";
import { symbolProps } from "@/lib/symbols";
import { fonts, space, useThemeColors, useTones } from "@/lib/theme";

const HEAD = 64;
const ROW = 136;
const NODE = 92;
const GLOW = 190;

export default function PathScreen() {
  const c = useThemeColors();
  const t = useTones();
  const p = useProgress();
  const padding = useTabPadding();
  const now = useNow("minute");
  const lord = dayLord(now.getDay());
  const run = streak(p.days, now);
  const xp = p.days[dayKey(now)] ?? 0;
  const next = nextLesson(p);
  const scroll = useRef<ScrollViewInstance>(null);
  const [width, setWidth] = useState(0);
  const settled = useRef(false);
  const fill = houseFill(p);

  return (
    <Ground>
    <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={padding} showsVerticalScrollIndicator={false}>
      <View style={{ overflow: "hidden", paddingLeft: space.margin }}>
        <Pressable accessibilityRole="button" accessibilityLabel={`${lord.name}'s day. About ${lord.name}`} onPress={() => router.push(`/about/graha/${lord.id}`)} className="flex-row items-center active:opacity-80">
          <View style={{ flex: 1, paddingRight: space.item }}>
            <DisplayText size={34} weight="400" family={fonts.display} fit accessibilityRole="header" style={{ color: c.foreground, lineHeight: 44 }}>
              {`${lord.name}\u2019s day`}
            </DisplayText>
            <T>{`${weekdays[now.getDay()]} belongs to ${lord.en}, the graha, or planet, of ${lord.rep}.`}</T>
          </View>
          <View style={{ marginRight: -30 }}>
            <Picture art={lord.id} size={138} />
          </View>
        </Pressable>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", gap: space.inset, paddingHorizontal: space.margin, marginTop: space.inset }}>
        <View accessible accessibilityLabel={`${run} day streak`} style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
          <SymbolView {...symbolProps("flame.fill")} size={24} tintColor={run ? c.primary : c.mutedForeground} />
          <T kind="strong">{run === 1 ? "1 day" : `${run} days`}</T>
        </View>
        <View accessible accessibilityRole="progressbar" accessibilityLabel="Today's goal" accessibilityValue={{ min: 0, max: p.goal, now: Math.min(xp, p.goal) }} style={{ flex: 1, height: 12, borderRadius: 6, backgroundColor: t.cardEdge, overflow: "hidden" }}>
          <View style={{ width: `${Math.min(100, (xp / p.goal) * 100)}%`, height: 12, borderRadius: 6, backgroundColor: c.primary }} />
        </View>
        <T kind="strong">{`${xp} of ${p.goal} XP`}</T>
      </View>

      <View style={{ marginTop: space.group }} onLayout={(e) => {
        // A tab hidden behind a lesson measures 0; keep the last real width.
        if (e.nativeEvent.layout.width > 0) setWidth(e.nativeEvent.layout.width);
      }}>
        {width > 0
          ? chapters.map((ch) => (
              <View
                key={ch.n}
                onLayout={(e) => {
                  if (settled.current || !next || !ch.lessons.includes(next)) return;
                  settled.current = true;
                  const y = e.nativeEvent.layout.y;
                  const at = ch.lessons.indexOf(next);
                  if (ch.n > 1 || at > 1) requestAnimationFrame(() => scroll.current?.scrollTo({ y: y + 170 + ROW * (at - 1), animated: false }));
                }}
              >
                <ChapterPath chapter={ch} width={width} fill={fill[ch.n - 1]} />
              </View>
            ))
          : null}
      </View>
      <View style={{ paddingHorizontal: space.margin, flexDirection: "row", alignItems: "center", gap: space.item }}>
        <Picture art={next ? "gaju" : "joy"} size={96} />
        <T style={{ flex: 1 }}>{next ? "The path ends here, with a full chart and your first reading." : "Every house is lit. Keep the lamp burning in Revise."}</T>
      </View>
    </ScrollView>
    </Ground>
  );
}

function ChapterPath({ chapter, width, fill }: { chapter: Chapter; width: number; fill: number }) {
  const c = useThemeColors();
  const p = useProgress();
  const list = chapter.lessons;
  const x0 = space.margin + 24;
  const x = (i: number) => (i % 2 === 0 ? space.margin + NODE / 2 : width - space.margin - NODE / 2);
  const y = (i: number) => HEAD + ROW / 2 + ROW * i;
  const last = list.length - 1;
  const end = HEAD + ROW * list.length + space.item;
  const count = list.filter((l) => p.done[l.id]).length;
  const pieces = [
    { d: `M${x0} ${HEAD - 12}Q${x0} ${y(0) - 40} ${x(0)} ${y(0)}`, on: isOpen(p, list[0].id) },
    ...list.slice(1).map((l, k) => ({ d: `M${x(k)} ${y(k)}C${x(k)} ${y(k) + 90} ${x(k + 1)} ${y(k + 1) - 90} ${x(k + 1)} ${y(k + 1)}`, on: isOpen(p, l.id) })),
    { d: `M${x(last)} ${y(last)}C${x(last)} ${y(last) + 90} ${x0} ${end - 50} ${x0} ${end}`, on: !!p.done[list[last].id] },
  ];
  return (
    <View style={{ height: end }}>
      <Svg width={width} height={end} style={{ position: "absolute" }}>
        {pieces.map((s) => (
          <Path key={s.d} d={s.d} stroke={c.primary} strokeOpacity={s.on ? 1 : 0.45} strokeWidth={s.on ? 5 : 3} strokeDasharray={s.on ? undefined : "2 9"} strokeLinecap="round" fill="none" />
        ))}
      </Svg>
      <View style={{ height: HEAD, flexDirection: "row", alignItems: "center", gap: space.item, paddingHorizontal: space.margin }}>
        <Kundli size={48} mark={fill === 1 ? chapter.n : undefined} fill={Array.from({ length: 12 }, (_, i) => (i === chapter.n - 1 ? fill : 0))} label={`House ${chapter.n}`} />
        <View style={{ flex: 1 }}>
          <T kind="title" accessibilityRole="header">
            {chapter.title}
          </T>
          <T kind="note" quiet>
            {fill === 1 ? `House ${chapter.n} is lit` : `${count} of ${list.length} lessons`}
          </T>
        </View>
      </View>
      {list.map((l, i) => (
        <Node key={l.id} lesson={l} side={i % 2 === 0 ? "left" : "right"} />
      ))}
    </View>
  );
}

function Node({ lesson, side }: { lesson: Lesson; side: "left" | "right" }) {
  const p = useProgress();
  const toast = useToast();
  const c = useThemeColors();
  const done = p.done[lesson.id];
  const open = isOpen(p, lesson.id);
  const current = open && !done;
  const go = () => (open ? router.push(`/lesson/${lesson.id}`) : toast.show({ message: `First finish ${nextLesson(p)?.title ?? "the path"}`, symbol: "lock.fill" }));
  const state = done ? "Done" : current ? (p.draft?.id === lesson.id ? "Resume" : "Start") : "Locked";
  const tag = useBlockTone("primary");
  return (
    <View style={{ height: ROW, flexDirection: side === "left" ? "row" : "row-reverse", alignItems: "center", gap: space.inset, paddingHorizontal: space.margin }}>
      {current ? (
        <View style={{ position: "absolute", top: (ROW - GLOW) / 2, [side]: space.margin + (NODE - GLOW) / 2, pointerEvents: "none" }}>
          <Halo size={GLOW} strong />
        </View>
      ) : null}
      <Block tone={current ? "primary" : "card"} round={(NODE + 5) / 2} onPress={go} label={`${lesson.title}. ${lesson.about}. ${state}`} style={{ width: NODE, height: NODE, alignItems: "center" }}>
        <View style={{ opacity: open ? 1 : 0.4 }}>
          <Picture art={lesson.art} size={/^h\d/.test(lesson.art) ? 50 : lesson.art === "gaju" ? 66 : 74} />
        </View>
      </Block>
      <Pressable accessible={false} onPress={go} style={{ flex: 1, alignItems: side === "left" ? "flex-start" : "flex-end", backgroundColor: "transparent" }} className="active:opacity-70">
        <T kind="strong" style={{ textAlign: side }}>
          {lesson.title}
        </T>
        {current ? (
          <View style={{ marginTop: 6, backgroundColor: tag.face, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 4 }}>
            <T kind="strong" color={tag.text}>
              {state}
            </T>
          </View>
        ) : (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            {done ? <SymbolView {...symbolProps(done.perfect ? "star.fill" : "checkmark")} size={17} tintColor={c.primary} /> : null}
            <T kind="note" quiet style={{ textAlign: side }}>
              {done ? (done.perfect ? "Perfect" : "Done") : lesson.about}
            </T>
          </View>
        )}
      </Pressable>
    </View>
  );
}
