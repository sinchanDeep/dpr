import { Pressable, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useEvent, useEventListener } from "expo";
import type { VideoPlayer } from "expo-video";
import { ThemedView } from "@/components/themed-view";
import { ActivityIndicator } from "react-native";
import { navigate } from "@/services/navigation";

const Controls = ({ videoPlayer }: { videoPlayer: VideoPlayer }) => {
  const { isPlaying } = useEvent(videoPlayer, "playingChange", { isPlaying: videoPlayer.playing });
  const { status, error } = useEvent(videoPlayer, "statusChange", { status: videoPlayer.status });
  useEventListener(videoPlayer, "playToEnd", () => {
    navigate({ type: "back" })
  });
  const buffering = (status?.toLowerCase()) === "loading";

  return (
    <ThemedView
      pointerEvents="box-none"
      className="absolute inset-0 flex-row items-center justify-center gap-14 bg-none min-w-80"
    >
      {<Pressable className="opacity-50" onPress={() => videoPlayer.seekBy(-10)} hitSlop={16}>
        <MaterialIcons name="replay-10" size={32} color="#fff" />
      </Pressable>}

      <View className="w-16 items-center justify-center">
        {buffering ? (
          <ActivityIndicator size="large" color="#fff" />
        ) : (
          <Pressable onPress={() => (isPlaying ? videoPlayer.pause() : videoPlayer.play())} hitSlop={16}>
            <MaterialIcons name={isPlaying ? "pause" : "play-arrow"} size={52} color="#fff" />
          </Pressable>
        )}
      </View>

      {<Pressable className="opacity-50" onPress={() => videoPlayer.seekBy(10)} hitSlop={16}>
        <MaterialIcons name="forward-10" size={32} color="#fff" />
      </Pressable>}
    </ThemedView>
  );
};

export default Controls;