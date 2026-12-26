import React, { useState } from 'react'
import { Alert, Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { navigate } from '@/services/navigation'
import VideoSettings from '../VideoSettings/VideoSettings'

const TopControl = ({ title, settingsOnClick }: { title: string,settingsOnClick: (settings: boolean) => void }) => {
    const insets = useSafeAreaInsets();
    const settings = false;
    return (
        <View
            className='w-full absolute px-12'
            style={{
                top: insets.top + 20
            }}
        >
            <View className='flex-row justify-between'>
                 <View className='flex flex-row items-center gap-3'>
                <Pressable onPress={() => {
                    navigate({
                        type : "back"
                    })
                }}>
                    <Ionicons size={20} color="#FFFFFF" name='arrow-back' />
                </Pressable>
                <Text className='text-lg text-[#FFFFFF] font-bold'>{title ? title : ""}</Text>
            </View>
            <View className='px-14'>
                <Pressable 
                    onPress={() => {
                        settingsOnClick(!settings)
                    }}
                >
                    <Ionicons color="white" name='settings-outline' size={20} />
                </Pressable>
            </View>
        </View>
           
        </View>
    )
}

export default TopControl