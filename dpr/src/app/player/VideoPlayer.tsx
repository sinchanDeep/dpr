import { useLocalSearchParams } from "expo-router";
import { ThemedView } from "@/components/themed-view";
import { AudioTrack, SubtitleTrack, useVideoPlayer, VideoSource, VideoView } from "expo-video";
import { ActivityIndicator, Platform, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import PlayerOverlay from "@/components/VideoPlayerControls/PlayerOverlay/PlayerOverlay";
import SeekBar from "@/components/VideoPlayerControls/SeekBar/SeekBar";
import { useEffect, useState } from "react";
import Controls from "@/components/VideoPlayerControls/controls/Controls";
import TopControl from "@/components/VideoPlayerControls/TopControl/TopControl";
import VideoSettings from "@/components/VideoPlayerControls/VideoSettings/VideoSettings";
import { PlayerEvents } from "@/events/PlayerEvents";
import { useEvent, useEventListener } from "expo";
import { NavigationBar } from 'expo-navigation-bar';


export default function PlayerScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const video = "@/assets/video/video.mp4"
  const url = "https://95d82560e23381cd853b0b60.blob.core.windows.net/video-output/LFdEySgTFA5zikcWQutBCy/cmaf/manifest.mpd"//"https://95d82560e23381cd853b0b60.blob.core.windows.net/video-output/AP29Qa2kkJwEm1r6v5FnF1/cmaf/manifest.mpd";//"https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";
  const widevinLicense = "https://a9a1bdd6.drm-widevine-licensing.axprod.net/AcquireLicense";
  const title = "Big buck bunny";
  const [isSettingsOn, setSettings] = useState<boolean>(false);

  const source: VideoSource = {
    uri: url,
    contentType: "dash",

    drm: {
      type: "widevine",
      licenseServer: widevinLicense,
      multiKey: true,
      headers: {
        "X-AxDRM-Message": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ2ZXJzaW9uIjoxLCJpZCI6Ijk1NjkzZGRiLTk1MmUtNGE3Yy1hNDU2LWU3NTBlYjM1ODJjMyIsImV4cGlyYXRpb25fZGF0ZSI6IjIwMjYtMTEtMjhUMDU6MDY6MjcrMDA6MDAiLCJjb21fa2V5X2lkIjoiYTRlZGMzZjMtNDRlYy00Mzk0LWEzMjMtYjRlYzAwNmFkYjcyIiwibWVzc2FnZSI6eyJ0eXBlIjoiZW50aXRsZW1lbnRfbWVzc2FnZSIsInZlcnNpb24iOjIsImNvbnRlbnRfa2V5c19zb3VyY2UiOnsiaW5saW5lIjpbeyJpZCI6ImJlODM4ZWFmLWFjMjctNDlkZi1iM2U3LTg3YzAxMWFhOTkzNiJ9LHsiaWQiOiJkNzA1ODY0YS0wODZiLTRhYzctODZjZi0zNWQyZGIxNjZiMjQifV19fX0.gdfLWY5N8hN1HySvqon78Bdi-elFebiC9vjw_jGgyLE"//"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ2ZXJzaW9uIjoxLCJpZCI6Ijc0NmE5M2ZjLTNmMDMtNDY3OC1hYmNhLWY2ZGEzM2ZiMTdlMiIsImV4cGlyYXRpb25fZGF0ZSI6IjIwMjYtMTEtMjNUMTI6NDI6MjIrMDA6MDAiLCJjb21fa2V5X2lkIjoiYTRlZGMzZjMtNDRlYy00Mzk0LWEzMjMtYjRlYzAwNmFkYjcyIiwibWVzc2FnZSI6eyJ0eXBlIjoiZW50aXRsZW1lbnRfbWVzc2FnZSIsInZlcnNpb24iOjIsImNvbnRlbnRfa2V5c19zb3VyY2UiOnsiaW5saW5lIjpbeyJpZCI6IjhlZmFmZDI2LWE2NjUtNDJjYS1iYjNkLTQzZmE0Y2IyYzBjNSJ9LHsiaWQiOiJlOWMyMTI2My05YzFjLTQyYTctYWMzOC0zZjFkOWUwNjBhZTYifV19fX0.0AmfdH9RFY5f5lLjizmETd-rbgxssEZsXOYiw4oezvg",
      },

    }
  }

  const player = useVideoPlayer("https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.mpd", (p) => {
    p.bufferOptions = { preferredForwardBufferDuration: 20 };
    p.play();
  });

  const handleResolution = (resolution: { id: string, text: string }) => {
    switch (resolution.id) {
      case "720p":
        //player.vi = { width: 1280, height: 720 };
        break;
      case "hd":
        break
      case "sd":
        //player.maxResolution = { width: 854, height: 480 };
        break;
      case "auto":
        //player.maxResolution = null;
        break;
    }
  };

  const handleAudio = (selectedAudio: AudioTrack) => {
    player.audioTrack = selectedAudio;
  }

  const handleSubtitleChange = (selecteSub : SubtitleTrack) => {
    player.subtitleTrack = selecteSub;
  }

  const handleSpeedChange = (speed : number) => {
    player.playbackRate = speed;
  }

  useEffect(() => {
    PlayerEvents.on("resolutionSelected", handleResolution);
    PlayerEvents.on("audioSelected", handleAudio);
    PlayerEvents.on("subSelected",handleSubtitleChange)
    PlayerEvents.on("speedSelected",handleSpeedChange);
    return () => {
      PlayerEvents.off("resolutionSelected", handleResolution);
      PlayerEvents.off("audioSelected", handleAudio);
      PlayerEvents.off("subSelected",handleSubtitleChange)
      PlayerEvents.off("speedSelected",handleSpeedChange);
    };
  }, []);

  useEffect(() => {
    if (isSettingsOn) {
      player.pause();
    } else {
      player.play();
    }
  }, [isSettingsOn])


  const settingsOnClick = (showSettings: boolean) => {
    setSettings(showSettings)
  }

  const handleFullscreenEnter = () => {
    if (Platform.OS === "android") {
      NavigationBar.setHidden(true);
    }
  };

  const handleFullscreenExit = () => {
    if (Platform.OS === "android") {
      NavigationBar.setHidden(false);
    }
  };

  useEffect(() => {
    if (Platform.OS !== "android") return;
    NavigationBar.setHidden(true);
    return () => NavigationBar.setHidden(false);
  }, []);

  return (
    <ThemedView className="flex-1 items-center justify-center bg-black">
      <StatusBar hidden />
      {url ? (
        <View style={styles.stage}>
          <VideoView
            className="z-0"
            player={player}
            pointerEvents="none"
            style={styles.stage}
            contentFit="contain"
            surfaceType="surfaceView"
            nativeControls={false}
            allowsPictureInPicture
            fullscreenOptions={{ enable: true }}
            onFullscreenEnter={handleFullscreenEnter}
            onFullscreenExit={handleFullscreenExit}
            
          />
          {isSettingsOn ?
            <VideoSettings videoPlayer={player} onClose={() => { setSettings(false) }} />
            :
            <PlayerOverlay playing={player.playing}>
              <TopControl settingsOnClick={settingsOnClick} title={title} />
              <SeekBar VideoPlayer={player} />
              <Controls videoPlayer={player} />
            </PlayerOverlay>
            
            }
        </View>
      ) : (
        <ActivityIndicator color="#fff" />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  stage: {
  ...StyleSheet.absoluteFill
},
});

