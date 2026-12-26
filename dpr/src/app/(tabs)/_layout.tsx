import TabBar from '@/components/TabBar/TabBar'
import { ThemedView } from '@/components/themed-view'
import { Tabs } from 'expo-router'
import React from 'react'

const TabLayout = () => {
  return (
    <ThemedView className='flex-1 '>
        <Tabs
            screenOptions={{
            headerShown: false,
            tabBarHideOnKeyboard: true,
            sceneStyle: {
                backgroundColor: "#0F0F14",
            }
            }}
            tabBar={(props) => <TabBar {...props} />}
        >
            <Tabs.Screen name="index"/>
            <Tabs.Screen name="ProfileScreen"/>

        </Tabs>
    </ThemedView>
  )
}

export default TabLayout