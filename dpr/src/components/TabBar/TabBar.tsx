import React from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

// keys must match your file names in app/(tabs)
const TABS: Record<string, { label: string; on: IconName; off: IconName }> = {
  index:         { label: "Home",    on: "home",     off: "home-outline" },
  SearchScreen:  { label: "Search",  on: "search",   off: "search-outline" },
  watchlist:     { label: "Watchlist", on: "bookmark", off: "bookmark-outline" },
  ProfileScreen: { label: "Profile", on: "person",   off: "person-outline" },
};

type TabRoute = BottomTabBarProps["state"]["routes"][number];

const ACTIVE = "#3C87F7";
const INACTIVE = "#9A9AA5";


const TabBar = ({ state, navigation }: BottomTabBarProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      className="absolute left-0 right-0 items-center"
      style={{ bottom: insets.bottom }}
    >
      <ThemedView className="flex-row  items-center justify-center gap-10 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#2d2d39] px-12 py-3">
        {state.routes.map((route : TabRoute , index : number) => {
          const tab = TABS[route.name];
          if (!tab) return null; 

          const focused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={tab.label}
              className="items-center gap-1"
            >
              <Ionicons
                name={focused ? tab.on : tab.off}
                size={22}
                color={focused ? ACTIVE : INACTIVE}
              />
              <ThemedText
                className={focused ? "text-xs text-[#3C87F7]" : "text-xs text-[#9A9AA5]"}
              >
                {tab.label}
              </ThemedText>
            </Pressable>
          );
        })}
      </ThemedView>
    </View>
  );
};

export default TabBar;