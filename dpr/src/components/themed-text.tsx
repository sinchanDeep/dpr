import { Platform, Text, type TextProps } from "react-native";
import { twMerge } from "tailwind-merge";

import { Fonts, ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export type ThemedTextProps = TextProps & {
  type?: "default" | "title" | "small" | "smallBold" | "subtitle" | "link" | "linkPrimary" | "code";
  themeColor?: ThemeColor;
  className?: string;
};

const typeClasses: Record<NonNullable<ThemedTextProps["type"]>, string> = {
  default: "text-base leading-6 font-medium",
  title: "text-5xl leading-[52px] font-semibold",
  small: "text-sm leading-5 font-medium",
  smallBold: "text-sm leading-5 font-bold",
  subtitle: "text-[32px] leading-[44px] font-semibold",
  link: "text-sm leading-[30px]",
  linkPrimary: "text-sm leading-[30px] text-[#3c87f7]",
  code: Platform.select({ android: "text-xs font-bold", default: "text-xs font-medium" })!,
};

const COLOR_CLASS =
  /(^|\s)(dark:)?text-(?!xs\b|sm\b|base\b|lg\b|xl\b|[2-9]xl\b|\[\d+px\]|left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)/;

export function ThemedText({
  style,
  className,
  type = "default",
  themeColor,
  ...rest
}: ThemedTextProps) {
  const theme = useTheme();

  const classes = twMerge(typeClasses[type], className);

  // Inline style beats className, so only set it when nothing else defines a color
  const needsThemeColor = themeColor || !COLOR_CLASS.test(classes);
  const themeColorStyle = needsThemeColor ? { color: theme[themeColor ?? "text"] } : null;

  return (
    <Text
      {...rest}
      className={classes}
      style={[
        themeColorStyle,
        type === "code" && { fontFamily: Fonts.mono },
        style,
      ]}
    />
  );
}