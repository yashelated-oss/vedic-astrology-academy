import { useNow } from "@/components/native";

import { nextLesson, dayKey } from "./progress";
import { defineNotifications } from "./os/notifications";
import { useProgress } from "./store";

const reminders = defineNotifications({ lesson: { label: "Daily lesson" } });

/** Keeps one daily reminder in step with the person's settings, and skips a day they already learned. */
export function ReminderSync() {
  const p = useProgress();
  const now = useNow("minute");
  const learned = !!p.days[dayKey(now)];
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const next = nextLesson(p);
  reminders.useSchedule(
    p.reminder.on
      ? [{ id: "daily", kind: "lesson", title: next ? `Next up: ${next.title}` : "Keep your lamp lit", body: next?.about ?? "Eight quick questions to stay sharp", at: { daily: { hour: p.reminder.hour, minute: p.reminder.minute }, from: learned ? tomorrow : undefined } }]
      : [],
  );
  return null;
}
