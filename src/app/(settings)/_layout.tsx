import { useStackScreenOptions } from "@/utils/use-stack-screen-options";
import { Stack } from "expo-router";

export default function SettingsLayout() {
  const stackScreenOptions = useStackScreenOptions();

  return (
    <Stack
      screenOptions={{
        ...stackScreenOptions,
        headerLargeTitleShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="settings"
        options={{
          title: "Settings",
        }}
      />
      <Stack.Screen
        name="profile"
        options={{
          title: "Profile",
        }}
      />
    </Stack>
  );
}
