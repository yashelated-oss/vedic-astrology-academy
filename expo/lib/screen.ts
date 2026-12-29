import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";

import { readable } from "./layout";

/** Padding for a tab's scroll content. On iPhone the native tabs inset it themselves. */
export function useTabPadding() {
  const { top } = useSafeAreaInsets();
  const bar = useTabBarClearance();
  return { ...readable, paddingTop: (Platform.OS === "ios" ? 0 : top) + 16, paddingBottom: bar + 32 };
}
