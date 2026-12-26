import { VideoPlayer } from 'expo-video';
import { useEffect, useRef, useState } from 'react'
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {  useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { runOnJS } from 'react-native-worklets';
import { View } from 'react-native';
import { ThemedText } from '@/components/themed-text';

const clamp = (v: number) => {
  "worklet";
  return Math.min(1, Math.max(0, v));
};

const SeekBar = ( { VideoPlayer } : { VideoPlayer : VideoPlayer }) => {
    const scrubbing = useSharedValue(false);
    const progress = useSharedValue(
      VideoPlayer.duration > 0 ? clamp(VideoPlayer.currentTime / VideoPlayer.duration) : 0
    );
    const buffered = useSharedValue(0);
    const width = useSharedValue(1);
    const wasPlaying = useRef(false);
    const lastSeek = useRef(0);

    const [elapsed, setElapsed] = useState(Math.floor(VideoPlayer.currentTime));
    const [total, setTotal] = useState(Math.floor(VideoPlayer.duration));

  useEffect(() => {
    VideoPlayer.timeUpdateEventInterval = 0.25;
    const sub = VideoPlayer.addListener("timeUpdate", ({ currentTime, bufferedPosition }) => {
      const d = VideoPlayer.duration;
      if (d <= 0) return;
      buffered.value = Math.min(1, bufferedPosition / d);
      if (!scrubbing.value) progress.value = clamp(currentTime / d);
      
    });
    return () => sub.remove();
  }, [VideoPlayer]);

    useEffect(() => {
    const a = VideoPlayer.addListener("timeUpdate", ({ currentTime }) => {
      const s = Math.floor(currentTime);
      setElapsed((prev) => (prev === s ? prev : s));
    });
    const b = VideoPlayer.addListener("sourceLoad", ({ duration }) => {
      setTotal(Math.floor(duration));
    });
    return () => {
      a.remove();
      b.remove();
    };
  }, [VideoPlayer]);

    const startScrub = () => {
      wasPlaying.current = VideoPlayer.playing;
      VideoPlayer.pause();
      VideoPlayer.seekTolerance = { toleranceBefore: 2, toleranceAfter: 2 };
      VideoPlayer.scrubbingModeOptions = { scrubbingModeEnabled: true };
    }

    const previousSeek = (p : number) => {
      const now = Date.now();
      if(now - lastSeek.current < 120 || VideoPlayer.duration <= 0) return;
      lastSeek.current = now;
      VideoPlayer.currentTime = p * VideoPlayer.duration
      if (VideoPlayer.duration > 0) VideoPlayer.currentTime = p * VideoPlayer.duration;
      if (wasPlaying.current) VideoPlayer.play();
    }

    const endScrub = (p : number) => {
      VideoPlayer.scrubbingModeOptions = { scrubbingModeEnabled: false };
      VideoPlayer.seekTolerance = { toleranceBefore: 0, toleranceAfter: 0 };
    }

    const pan = Gesture.Pan()
                .minDistance(0)
                .onBegin((e) => {
                    scrubbing.value = true;
                    progress.value = clamp(e.x / width.value )
                    runOnJS(startScrub)();
                })
                .onUpdate((e) => {
                  progress.value = clamp(e.x / width.value);
                  runOnJS(previousSeek)(progress.value);
                })
                .onEnd((e) => {
                  runOnJS(endScrub)(progress.value);
                })
                .onFinalize((e) => {
                  scrubbing.value = false;
                });

  const fill = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
  const buf = useAnimatedStyle(() => ({ width: `${buffered.value * 100}%` }));
  const thumb = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * width.value - 7 }, { scale: scrubbing.value ? 1.4 : 1 }],
  }));

  const timeFormatter = (n : number) => {
    const h = Math.floor(n / 3600);
    const m = Math.floor((n % 3600) / 60);
    const sec = Math.floor(n % 60);
    const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
    return `${h > 0 ? h + ":" : ""}${mm}:${String(sec).padStart(2, "0")}`;
  }

  return (
    <View className='w-full px-16 bottom-9 absolute self-center'>
      <View className='flex flex-row justify-between'>
        <ThemedText>{timeFormatter(elapsed)}</ThemedText>
        <ThemedText>{timeFormatter(total)}</ThemedText>
      </View>
      <GestureDetector gesture={pan}>
      <View className="h-10 justify-center" onLayout={(e) => (width.value = e.nativeEvent.layout.width)}>
        <View className="h-1 rounded-full bg-white/20 overflow-hidden">
          <Animated.View className="absolute h-1 bg-white/40" style={buf} />
          <Animated.View className="absolute h-1 bg-[#3C87F7]" style={fill} />
        </View>
        <Animated.View className="absolute h-3.5 w-3.5 rounded-full bg-white" style={thumb} />
      </View>
    </GestureDetector>
    </View>
    

  )
}

export default SeekBar