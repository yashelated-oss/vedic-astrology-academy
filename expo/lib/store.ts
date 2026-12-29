import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSyncExternalStore } from "react";

import { empty, type Progress } from "./progress";

const KEY = "jyoti.progress.v1";
let state: Progress = empty;
let loaded = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

AsyncStorage.getItem(KEY)
  .then((raw) => {
    if (raw) state = { ...empty, ...(JSON.parse(raw) as Partial<Progress>) };
  })
  .catch(() => {})
  .finally(() => {
    loaded = true;
    emit();
  });

export const getProgress = () => state;
export function update(change: (p: Progress) => Progress) {
  state = change(state);
  emit();
  AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
}
export const useProgress = () => useSyncExternalStore(subscribe, getProgress, getProgress);
export const useProgressReady = () => useSyncExternalStore(subscribe, () => loaded, () => loaded);
