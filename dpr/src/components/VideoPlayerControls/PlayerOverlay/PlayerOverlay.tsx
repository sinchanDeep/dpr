import { ThemedText } from "@/components/themed-text";
import React, { useEffect, useRef, useState } from "react";
import { Pressable, Text } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

type Props = { playing: boolean; children: React.ReactNode };

const PlayerOverlay = ({ playing, children }: Props) => {
  const [visible, setVisible] = useState(true);
  const [touchTick, setTouchTick] = useState(0); // bumps on any touch to restart the timer
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    clearTimeout(timer.current);
    if (visible && playing) {
      timer.current = setTimeout(() => setVisible(false), 3000);
    }
    return () => clearTimeout(timer.current);
  }, [visible, playing, touchTick]);

  return (
    <Pressable className="absolute inset-0 z-50" onPress={() => setVisible((v) => !v)}>
      {visible && (
        <Animated.View
          entering={FadeIn.duration(150)}
          exiting={FadeOut.duration(150)}
          className="flex-1 justify-end items-center bg-black/40"
          onTouchStart={() => setTouchTick((t) => t + 1)}
        >
          {children}
        </Animated.View>
      )}
    </Pressable>
  );
};

export default PlayerOverlay;