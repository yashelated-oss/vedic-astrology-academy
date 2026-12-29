import { ScrollView, View } from "react-native";

import { BlockButton } from "@/components/Block";
import { Kundli } from "@/components/Kundli";
import { T } from "@/components/T";
import { DateField, SegmentedControl, Toggle, useNow } from "@/components/native";
import { type DayMark, MonthGrid } from "@/components/ui/MonthGrid";
import { useToast } from "@/components/ui/Toast";
import { useNotificationPermission } from "@/lib/os/notifications";
import { empty, houseFill, streak } from "@/lib/progress";
import { useTabPadding } from "@/lib/screen";
import { getProgress, update, useProgress } from "@/lib/store";
import { radius, space, useThemeColors } from "@/lib/theme";

export default function YouScreen() {
  const c = useThemeColors();
  const p = useProgress();
  const padding = useTabPadding();
  const toast = useToast();
  const now = useNow("minute");
  const run = streak(p.days, now);
  const total = Object.values(p.days).reduce((a, b) => a + b, 0);
  const lit = houseFill(p).filter((f) => f === 1).length;
  const permission = useNotificationPermission();
  const reminder = new Date(now);
  reminder.setHours(p.reminder.hour, p.reminder.minute, 0, 0);
  const marks: Record<string, DayMark> = Object.fromEntries(Object.entries(p.days).map(([k, xp]) => [k, { level: xp >= p.goal ? 3 : xp >= p.goal / 2 ? 2 : 1, label: `${xp} XP` }]));

  const setReminder = async (on: boolean) => {
    if (on && !permission.allowed) {
      const ok = await permission.ask();
      if (!ok) {
        toast.show(permission.state === "denied" ? { message: "Notifications are off for Jyoti", action: { label: "Settings", onPress: permission.openSettings } } : { message: "The reminder stays off" });
        return;
      }
    }
    update((s) => ({ ...s, reminder: { ...s.reminder, on } }));
  };
  const reset = () => {
    const before = getProgress();
    update((s) => ({ ...empty, goal: s.goal, reminder: s.reminder }));
    toast.show({ message: "Progress cleared", action: { label: "Undo", onPress: () => update(() => before) } });
  };
  const panel = { backgroundColor: c.card, borderRadius: radius.card, padding: space.inset } as const;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ ...padding, paddingHorizontal: space.margin }}>
      <T kind="hero" accessibilityRole="header">
        Your chart
      </T>
      <T>{lit === 0 ? "Finish both lessons in a chapter and its house turns red." : lit === 1 ? "1 of 12 houses lit." : `${lit} of 12 houses lit.`}</T>
      <View style={{ alignItems: "center", marginTop: space.inset }}>
        <Kundli size={264} fill={houseFill(p)} numbers label={`Your chart, ${lit} of 12 houses lit`} />
      </View>
      <View style={{ flexDirection: "row", marginTop: space.margin }}>
        <View style={{ flex: 1 }}>
          <T kind="hero">{run}</T>
          <T kind="note">{run === 1 ? "day in a row" : "days in a row"}</T>
        </View>
        <View style={{ flex: 1 }}>
          <T kind="hero">{total}</T>
          <T kind="note">XP in all</T>
        </View>
      </View>

      <T kind="title" accessibilityRole="header" style={{ marginTop: space.group, marginBottom: space.item }}>
        Days you learned
      </T>
      <View style={{ ...panel, paddingHorizontal: 0 }}>
        <MonthGrid marks={marks} today={now} onTint={c.primaryForeground} />
      </View>

      <T kind="title" accessibilityRole="header" style={{ marginTop: space.group, marginBottom: space.item }}>
        Daily goal
      </T>
      <SegmentedControl
        value={String(p.goal)}
        onChange={(v) => update((s) => ({ ...s, goal: Number(v) }))}
        options={[
          { label: "10 XP", value: "10" },
          { label: "20 XP", value: "20" },
          { label: "30 XP", value: "30" },
        ]}
      />
      <T kind="title" accessibilityRole="header" style={{ marginTop: space.group, marginBottom: space.item }}>
        Reminder
      </T>
      <View style={panel}>
        <Toggle
          label="Remind me each day"
          detail={process.env.EXPO_OS === "web" ? "Works in the installed app" : "Skipped on days you've already learned"}
          disabled={process.env.EXPO_OS === "web"}
          value={p.reminder.on}
          onChange={setReminder}
        />
        {p.reminder.on ? <DateField label="Time" mode="time" value={reminder} onChange={(d) => update((s) => ({ ...s, reminder: { ...s.reminder, hour: d.getHours(), minute: d.getMinutes() } }))} /> : null}
      </View>
      {total > 0 ? (
        <View style={{ marginTop: space.group }}>
          <BlockButton tone="card" title="Clear my progress" onPress={reset} />
        </View>
      ) : null}
    </ScrollView>
  );
}
