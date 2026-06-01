import type { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { useCSSVariable } from "uniwind";

const GLASS = isLiquidGlassAvailable();
const IS_ANDROID = process.env.EXPO_OS === "android";

export function useStackScreenOptions(): NativeStackNavigationOptions {
  const appForeground = useCSSVariable("--app-foreground") as string;
  const appBackground = useCSSVariable("--app-background") as string;

  return {
    headerTransparent: GLASS,
    headerBackButtonDisplayMode: GLASS ? "minimal" : "default",
    headerTintColor: appForeground,
    headerShadowVisible: IS_ANDROID ? false : undefined,
    headerStyle: IS_ANDROID
      ? {
          backgroundColor: appBackground,
        }
      : undefined,
  };
}
