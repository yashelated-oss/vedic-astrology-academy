import { useMemo, useState } from "react";
import { useWindowDimensions, View } from "react-native";

import { Block, type Tone, useBlockTone } from "@/components/Block";
import { Kundli } from "@/components/Kundli";
import { Picture } from "@/components/Picture";
import { Halo } from "@/components/Sky";
import { T } from "@/components/T";
import { seeded, shuffle, type Step } from "@/lib/content/course";
import { grahas, rashis } from "@/lib/content/entities";
import { impact, tick } from "@/lib/haptics";
import { READABLE_WIDTH } from "@/lib/layout";
import { radius, space, useDepth, useThemeColors } from "@/lib/theme";

type Of<K extends Step["t"]> = Extract<Step, { t: K }>;
type Props<K extends Step["t"]> = { step: Of<K>; answered: boolean; onAnswer: (right: boolean) => void };
const said = (id: string) => [...grahas, ...rashis].find((x) => x.id === id)?.en ?? id;

export function StepView({ step, answered, onAnswer }: { step: Step; answered: boolean; onAnswer: (right: boolean) => void }) {
  const p = { answered, onAnswer };
  switch (step.t) {
    case "teach": return <Teach step={step} />;
    case "choice": return <Choice step={step} {...p} />;
    case "pics": return <Pics step={step} {...p} />;
    case "match": return <Match step={step} {...p} />;
    case "order": return <Order step={step} {...p} />;
    case "house": return <House step={step} {...p} />;
  }
}

function useWide() {
  return Math.min(useWindowDimensions().width, READABLE_WIDTH) - space.margin * 2;
}

function Question({ children }: { children: string }) {
  return (
    <T kind="title" accessibilityRole="header" style={{ marginBottom: space.margin }}>
      {children}
    </T>
  );
}

function Label({ tone, children, centre }: { tone: Tone; children: string; centre?: boolean }) {
  const c = useBlockTone(tone);
  return (
    <T kind="strong" color={c.text} style={centre ? { textAlign: "center" } : undefined}>
      {children}
    </T>
  );
}

function Teach({ step }: { step: Of<"teach"> }) {
  const c = useThemeColors();
  const depth = useDepth();
  const words = (
    <>
      {step.sa ? <T kind="hero">{step.sa}</T> : null}
      <T kind={step.art || step.sa || step.story ? "title" : "hero"} color={step.story ? c.primary : undefined} accessibilityRole="header">
        {step.title}
      </T>
      <T style={{ marginTop: space.stack, fontSize: 19, lineHeight: 29 }}>{step.body}</T>
    </>
  );
  return (
    <View>
      {step.art ? (
        <View style={{ alignItems: "center", marginTop: -space.margin, marginBottom: step.story ? -space.item : -space.stack }}>
          <Halo size={300} strong>
            <Picture art={step.art} size={/^h\d/.test(step.art) ? 210 : 230} />
          </Halo>
        </View>
      ) : null}
      {/* A story is told on its own leaf of paper, apart from the plain teaching. */}
      {step.story ? <View style={{ backgroundColor: c.card, borderRadius: radius.card, padding: space.margin, ...depth }}>{words}</View> : words}
    </View>
  );
}

const toneFor = (answered: boolean, right: boolean, picked: boolean): Tone => (answered && right ? "teal" : answered && picked ? "ink" : "card");

function Choice({ step, answered, onAnswer }: Props<"choice">) {
  const [picked, setPicked] = useState<string | null>(null);
  const options = useMemo(() => shuffle(step.options, seeded(step.q)), [step]);
  return (
    <View>
      {step.art ? (
        <View style={{ alignItems: "center", marginTop: -space.item, marginBottom: space.stack }}>
          <Halo size={200}>
            <Picture art={step.art} size={164} />
          </Halo>
        </View>
      ) : null}
      <Question>{step.q}</Question>
      <View style={{ gap: space.item }}>
        {options.map((o) => {
          const right = o === step.options[0];
          const tone = toneFor(answered, right, picked === o);
          return (
            <Block key={o} tone={tone} disabled={answered} label={o} selected={picked === o} onPress={() => { setPicked(o); onAnswer(right); }} style={{ paddingHorizontal: space.inset, paddingVertical: 12 }}>
              <Label tone={tone}>{o}</Label>
            </Block>
          );
        })}
      </View>
    </View>
  );
}

function Pics({ step, answered, onAnswer }: Props<"pics">) {
  const [picked, setPicked] = useState<string | null>(null);
  const options = useMemo(() => shuffle(step.options, seeded(step.q + step.options.join())), [step]);
  const cell = (useWide() - space.item) / 2;
  return (
    <View>
      <Question>{step.q}</Question>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.item }}>
        {options.map((o, i) => {
          const right = o === step.options[0];
          return (
            <Block key={o} tone={toneFor(answered, right, picked === o)} disabled={answered} selected={picked === o} label={answered ? said(o) : `Picture ${i + 1}`} onPress={() => { setPicked(o); onAnswer(right); }} style={{ width: cell, height: cell * 0.98, alignItems: "center" }}>
              <Picture art={o} size={cell * 0.78} />
            </Block>
          );
        })}
      </View>
    </View>
  );
}

function Match({ step, answered, onAnswer }: Props<"match">) {
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [miss, setMiss] = useState<{ l: number; r: number } | null>(null);
  const [slips, setSlips] = useState(0);
  const all = step.pairs.map((_, i) => i);
  const rights = useMemo(() => shuffle(step.pairs.map((_, i) => i), seeded(step.pairs.flat().join())), [step]);
  const pickLeft = (i: number) => { tick(); setMiss(null); setLeft(i); };
  const pickRight = (i: number) => {
    if (left === null) return;
    if (left !== i) { impact(); setSlips(slips + 1); setMiss({ l: left, r: i }); setLeft(null); return; }
    tick();
    const next = [...done, i];
    setDone(next); setLeft(null); setMiss(null);
    if (next.length === step.pairs.length) onAnswer(slips < 2);
  };
  const card = (side: 0 | 1, i: number) => {
    const isDone = done.includes(i);
    const tone: Tone = isDone ? "teal" : (side === 0 ? miss?.l : miss?.r) === i ? "ink" : side === 0 && left === i ? "primary" : "card";
    return (
      <Block key={i} tone={tone} disabled={answered || isDone || (side === 1 && left === null)} selected={side === 0 && left === i} label={step.pairs[i][side]} onPress={() => (side === 0 ? pickLeft(i) : pickRight(i))} style={{ paddingHorizontal: 10, minHeight: 60 }}>
        <Label tone={tone} centre>
          {step.pairs[i][side]}
        </Label>
      </Block>
    );
  };
  return (
    <View>
      <Question>{step.q}</Question>
      <T quiet style={{ marginTop: -space.item, marginBottom: space.inset }}>Tap one on the left, then its partner.</T>
      <View style={{ flexDirection: "row", gap: space.item }}>
        <View style={{ flex: 1, gap: space.item }}>{all.map((i) => card(0, i))}</View>
        <View style={{ flex: 1, gap: space.item }}>{rights.map((i) => card(1, i))}</View>
      </View>
    </View>
  );
}

function Order({ step, answered, onAnswer }: Props<"order">) {
  const [placed, setPlaced] = useState<string[]>([]);
  const pool = useMemo(() => {
    const s = shuffle(step.items, seeded(step.items.join()));
    return s.every((x, i) => x === step.items[i]) ? [...s].reverse() : s;
  }, [step]);
  const put = (x: string) => {
    tick();
    const next = placed.includes(x) ? placed.filter((y) => y !== x) : [...placed, x];
    setPlaced(next);
    if (next.length === step.items.length) onAnswer(next.every((y, i) => y === step.items[i]));
  };
  return (
    <View>
      <Question>{step.q}</Question>
      <T quiet style={{ marginTop: -space.item, marginBottom: space.inset }}>Tap them first to last. Tap again to take one back.</T>
      <View style={{ gap: space.item }}>
        {pool.map((x) => {
          const at = placed.indexOf(x);
          const tone: Tone = answered ? (step.items[at] === x ? "teal" : "ink") : at >= 0 ? "primary" : "card";
          return (
            <Block key={x} tone={tone} disabled={answered} selected={at >= 0} label={at >= 0 ? `${x}, number ${at + 1}` : x} onPress={() => put(x)} style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-start", paddingHorizontal: space.inset, gap: space.item }}>
              <View style={{ width: 24 }}>
                <Label tone={tone}>{at >= 0 ? String(at + 1) : ""}</Label>
              </View>
              <Label tone={tone}>{x}</Label>
            </Block>
          );
        })}
      </View>
    </View>
  );
}

function House({ step, answered, onAnswer }: Props<"house">) {
  const [picked, setPicked] = useState<number>();
  return (
    <View>
      <Question>{step.q}</Question>
      <View style={{ alignItems: "center" }}>
        <Kundli
          size={Math.min(useWide(), 360)}
          mark={answered && picked !== step.n ? picked : undefined}
          right={answered ? step.n : undefined}
          numbers={answered}
          onPick={(n) => { if (answered) return; setPicked(n); onAnswer(n === step.n); }}
        />
      </View>
    </View>
  );
}
