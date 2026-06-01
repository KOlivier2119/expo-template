import { Icon } from "@/components/icon";
import { StackHeaderButton } from "@/components/stack-header-button";
import * as Application from "expo-application";
import { Link, Stack, useRouter } from "expo-router";
import type { LucideIcon } from "lucide-react-native";
import {
    Bell,
    ChevronRight,
    CircleDollarSign,
    CircleUser,
    Globe,
    Info,
    LogOut,
    ShieldCheck,
    SunMoon,
    TrendingUp,
    Vibrate,
    X,
} from "lucide-react-native";
import { useState } from "react";
import { Alert, Pressable, ScrollView, Switch, Text, View } from "react-native";

export default function SettingsScreen() {
  const router = useRouter();
  const [hapticFeedback, setHapticFeedback] = useState(true);

  const showAbout = () => {
    Alert.alert(
      Application.applicationName ?? "App",
      `${Application.applicationName} v${Application.nativeApplicationVersion} (${Application.nativeBuildVersion})`,
      [{ text: "OK" }],
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <StackHeaderButton
              icon={X}
              onPress={() => router.back()}
              accessibilityLabel="Close settings"
              className="p-2 -ml-1 active:opacity-60"
            />
          ),
          headerRight: () => (
            <StackHeaderButton
              icon={Info}
              onPress={showAbout}
              accessibilityLabel="About"
              className="p-2 -mr-1 active:opacity-60"
            />
          ),
        }}
      />

      <ScrollView
        className="flex-1 bg-background text-foreground"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="android:pb-safe"
      >
      {/* Email */}
      <View className="mx-5 mt-4 mb-5 bg-muted rounded-xl px-4 py-3 border-continuous">
        <Text selectable className="text-[15px] text-foreground">
          jane@example.com
        </Text>
      </View>

      {/* Account */}
      <SettingsRow
        icon={CircleUser}
        label="Profile"
        href="/(settings)/profile"
      />
      <SettingsRow icon={CircleDollarSign} label="Billing" detail="Pro plan" />
      <SettingsRow icon={TrendingUp} label="Usage" />

      <SectionDivider />

      {/* Preferences */}
      <SettingsRow icon={SunMoon} label="Appearance" detail="System" />
      <SettingsRow icon={Globe} label="Language" detail="EN" />
      <SettingsRow icon={Bell} label="Notifications" />
      <SettingsRow icon={ShieldCheck} label="Privacy" />

      <SectionDivider />

      {/* Toggles */}
      <SettingsToggleRow
        icon={Vibrate}
        label="Haptic feedback"
        value={hapticFeedback}
        onValueChange={setHapticFeedback}
      />

      <SectionDivider />

      {/* Log out */}
      <Pressable className="flex-row items-center px-5 py-3.5 gap-4 active:bg-muted">
        <Icon icon={LogOut} className="w-5 h-5 text-foreground" />
        <Text className="text-[17px] text-foreground">Log out</Text>
      </Pressable>
    </ScrollView>
    </>
  );
}

function SectionDivider() {
  return <View className="h-px bg-border mx-5" />;
}

function SettingsRow({
  icon,
  label,
  detail,
  href,
}: {
  icon: LucideIcon;
  label: string;
  detail?: string;
  href?: string;
}) {
  const content = (
    <View className="flex-row items-center px-5 py-3.5 gap-4 active:bg-muted">
      <Icon icon={icon} className="w-5 h-5 text-foreground" />
      <Text className="flex-1 text-[17px] text-foreground">{label}</Text>
      {detail && (
        <Text className="text-[15px] text-muted-foreground">{detail}</Text>
      )}
      <Icon icon={ChevronRight} className="w-3.5 h-3.5 text-muted-foreground" />
    </View>
  );

  if (href) {
    return (
      <Link href={href as any} asChild>
        <Pressable>{content}</Pressable>
      </Link>
    );
  }

  return <Pressable>{content}</Pressable>;
}

function SettingsToggleRow({
  icon,
  label,
  value,
  onValueChange,
}: {
  icon: LucideIcon;
  label: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
}) {
  return (
    <View className="flex-row items-center px-5 py-3 gap-4">
      <Icon icon={icon} className="w-5 h-5 text-foreground" />
      <Text className="flex-1 text-[17px] text-foreground">{label}</Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}
