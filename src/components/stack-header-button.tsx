import { Icon } from "@/components/icon";
import type { LucideIcon } from "lucide-react-native";
import { Pressable } from "react-native";

type StackHeaderButtonProps = {
  icon: LucideIcon;
  onPress: () => void;
  accessibilityLabel: string;
  className?: string;
};

export function StackHeaderButton({
  icon,
  onPress,
  accessibilityLabel,
  className = "p-2 active:opacity-60",
}: StackHeaderButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      className={className}
    >
      <Icon icon={icon} className="w-6 h-6 text-foreground" />
    </Pressable>
  );
}
