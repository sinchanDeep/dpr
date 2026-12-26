import { View, type ViewProps } from "react-native";
import { twMerge } from "tailwind-merge";

import { ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export type ThemedViewProps = ViewProps & {
  type?: ThemeColor;
  className?: string;
};

export function ThemedView({
  style,
  className,
  type,
  ...otherProps
}: ThemedViewProps) {
  const theme = useTheme();

  // Caller already set a background (bg-white, dark:bg-red-500, bg-transparent, ...)
  const hasBgClass = /(^|\s)(dark:)?bg-/.test(className ?? "");

  // Explicit `type` wins over classes: inline style beats className in NativeWind
  const themeBg = type ? { backgroundColor: theme[type] } : null;

  // Only apply the default background when nothing else defines one
  const base = hasBgClass || type ? "" : "bg-white dark:bg-[#0F0F14]";

  return (
    <View
      {...otherProps}
      className={twMerge(base, className)}
      style={[themeBg, style]}
    />
  );
}