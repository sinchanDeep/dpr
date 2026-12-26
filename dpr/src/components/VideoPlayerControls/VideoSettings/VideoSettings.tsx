import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { Pressable, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import QualityCompoent from './QualityCompoent/QualityCompoent'
import AudioAndSubs from './AudioAndSubs/AudioAndSubs'
import { VideoPlayer } from 'expo-video'
import PlayBackSpeed from './PlayBackSpeed/PlayBackSpeed'

const VideoSettings = ({ onClose, videoPlayer }: { onClose: () => void, videoPlayer : VideoPlayer }) => {
    const insets = useSafeAreaInsets();
    type MapperType = {
        quality: React.ReactNode;
        audio_and_subtitles: React.ReactNode;
        playback_speed: React.ReactNode;
        };

    type menuType = {
        id : keyof MapperType
        text : string,
    }

    const mapper: MapperType = {
        quality: <QualityCompoent resolutions={videoPlayer.availableVideoTracks} />,
        audio_and_subtitles: <AudioAndSubs subtitles={videoPlayer.availableSubtitleTracks} audios = {videoPlayer.availableAudioTracks} />,
        playback_speed: <PlayBackSpeed />,
    };
      
    const menu : menuType[] = [
        {
            id: "quality",
            text: "Quality",
        },
        {
            id: "audio_and_subtitles",
            text: "Audio & Subtitles",
        },
        {
            id: "playback_speed",
            text: "Playback Speed",
        }
    ]
    const [selection, setSelection] = useState<keyof MapperType>("quality");
    return (
        <>
            <View  className='bg-black/80 absolute top-0 h-full w-full'>
                <ThemedView
                    style={{
                        top: insets.top + 20,
                        left: insets.left + 20
                    }}
                    className='flex bg-none px-10 flex-row justify-between'
                >
                    <View
                        className='flex-row h-auto gap-4 border-b border-[#7c7a7a] w-[90%]'
                    >
                        {
                            menu.map((menuItem) => {
                                return (
                                    <Pressable
                                        className={`${selection === menuItem.id ? "border-b border-white" : ""}`}
                                        key={menuItem.id} onPress={() => {
                                            setSelection(menuItem.id)
                                        }}>
                                        <ThemedText className={`${selection === menuItem.id ? " text-white" : "text-[#c7bcbc]"}`}>{menuItem.text}</ThemedText>
                                    </Pressable>
                                )
                            })
                        }
                    </View>
                    <Pressable
                        style={{
                            right: insets.right + 80
                        }}
                        className='px-14'
                        onPress={() => onClose()}    
                    >
                        <Ionicons name='close' size={28} color="white" />
                    </Pressable>
                </ThemedView>
            </View>
            <View className='relative bg-none top- py-4'
                style={{
                    left: insets.left + 60,
                    top : insets.top + 50
                }}    
            >
                {
                    mapper[selection]
                }
            </View>

        </>

    )
}

export default VideoSettings