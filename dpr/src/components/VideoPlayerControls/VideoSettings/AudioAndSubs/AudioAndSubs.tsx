import { ThemedText } from '@/components/themed-text'
import { PlayerEvents } from '@/events/PlayerEvents'
import { useAppDispatch, useAppSelector } from '@/hooks/use-redux'
import { updateAudio, updateSub } from '@/store/slices/PlayerSlice'
import { AudioTrack, SubtitleTrack } from 'expo-video'
import { FlatList, Pressable, Text, View, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const AudioAndSubs = ({ audios, subtitles }: { audios: AudioTrack[], subtitles : SubtitleTrack[] }) => {
    const { width, height } = useWindowDimensions()
    const insets = useSafeAreaInsets()
    const selectedAudio = useAppSelector((s) => s.player.selectedAudio);
    const selectedSub = useAppSelector((s) => s.player.selectedSub)
    const dispatch = useAppDispatch();
    const stageHeight = Math.min(height, width * 9 / 16)
    const listHeight = Math.max(80, Math.min(240, stageHeight - insets.top - 120))

    //feeding OFF pressable by myself
    // subsArr.unshift({
    //     subtitle: "OFF",
    //     initial: true
    // })

    PlayerEvents.emit("audioSelected", selectedAudio);
    PlayerEvents.emit("subSelected", selectedSub);
    return (
        <View className='flex-row justify-start'>
            <View className='w-[30%] flex-col h-[80%] items-start gap-5'>
                <Text className='text-[#b1acac] text-xl font-bold'>
                    AUDIO
                </Text>
                <FlatList
                    data={audios}
                    keyExtractor={(a, i) => `${a.language}-${i}`}
                    contentContainerStyle={{ gap: 24 }}
                    style={{ height: listHeight }}
                    
                    renderItem={({ item: audio }) => {
                        const isDefault = audio.isDefault || audio.name?.toLowerCase() === "english";
                        const isSelected = selectedAudio.label ? selectedAudio.label === audio.label : isDefault;

                        return (
                            <Pressable
                                onPress={() => dispatch(updateAudio(audio))}
                            >
                                <ThemedText className={`${isSelected ? "text-white font-bold" : "text-[#aaa4a4]"} text-lg`}>
                                    {audio.label}
                                </ThemedText>
                                {isDefault && <ThemedText className="text-xs">Original</ThemedText>}
                            </Pressable>
                        );
                    }}
                />
            </View>
            <View className='flex-1 flex-col h-[80%] items-start gap-5'>
                <Text className='text-[#b1acac] text-lg font-bold'>
                    SUBTITLES
                </Text>
                
                <View className='flex-col gap-6'>
                     
                    <FlatList
                        data={subtitles}
                        keyExtractor={(a, i) => `${a.label}-${i}`}
                        contentContainerStyle={{ gap: 24 }}
                        style={{ height: listHeight }}
                        
                        renderItem={({ item: subtitle }) => {
                            const isSelected = (selectedSub ? selectedSub.label === subtitle.label : subtitle.isDefault)

                            return (
                                <Pressable onPress={() => dispatch(updateSub(subtitle))} className='flex-col'>
                                    <ThemedText className={`${isSelected ? "text-white font-bold" : "text-[#aaa4a4]"} text-lg`}>
                                        {subtitle.label}
                                    </ThemedText>
                                </Pressable>
                            );
                        }}
                    />
                        {/* {
                        subsArr.map((audio) => {
                            const isSelected = (selectedSub ? selectedSub === audio.subtitle : audio.initial)
                            return (
                                <Pressable onPress={() => setSub(audio.subtitle)} className='flex-col' key={audio.subtitle}>
                                    <ThemedText className={`${isSelected ? "text-white font-bold" : "text-[#aaa4a4]"} text-lg`}>
                                        {audio.subtitle}
                                    </ThemedText>
                                </Pressable>
                            )
                        })
                    } */}
                </View>
            </View>
        </View>
    )
}

export default AudioAndSubs