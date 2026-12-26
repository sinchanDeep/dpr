import { ThemedText } from '@/components/themed-text'
import { PlayerEvents } from '@/events/PlayerEvents'
import { useAppDispatch, useAppSelector } from '@/hooks/use-redux'
import { updateSpeed } from '@/store/slices/PlayerSlice'
import React from 'react'
import { Pressable, ScrollView, View } from 'react-native'

const PlayBackSpeed = () => {
    const dispatch = useAppDispatch();
    const selectedSpeed = useAppSelector((s) => s.player.videoSpeed);
    const speedArr : number[] = [
        0.5,
        0.75,
        1,
        1.25,
        1.5
    ]
    PlayerEvents.emit("speedSelected",selectedSpeed);
  return (
    <View>
        <View className='gap-8'>
            {
                speedArr.map((speed) => {
                    return(
                        <Pressable onPress={() => dispatch(updateSpeed(speed))} className={`flex-row gap-2`} key={speed}>
                            <ThemedText className={`${selectedSpeed === speed ? "text-white" : "text-[#928e8e]"}`}>
                                {speed}x{speed === 1 && "  Normal"}
                            </ThemedText>
                        </Pressable>
                    )
                })
            }
        </View>
    </View>
  )
}

export default PlayBackSpeed