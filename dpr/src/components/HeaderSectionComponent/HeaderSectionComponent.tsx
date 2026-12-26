
import React from 'react'
import { ThemedView } from '../themed-view'
import { headerSectionType } from '@/Types/components/headerSectionTypes'
import { ThemedText } from '../themed-text'
import { Image } from 'expo-image'

const HeaderSectionComponent = ( { data } : { data : headerSectionType }) => {
  return (
    <ThemedView className='flex flex-row'>
        <ThemedView>
            <Image 
                source={{
                    uri : data.logo
                }}
            />
        </ThemedView>
        <ThemedView className='flex flex-row'>
            <Image 
                source={{
                    uri : data.settings.settingsLogo
                }}
            />
            <ThemedText>
                {
                    data.settings.settingsText
                }
            </ThemedText>
        </ThemedView>
    </ThemedView>
  )
}

export default HeaderSectionComponent