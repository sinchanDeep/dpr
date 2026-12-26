import React from 'react'
import { ThemedText } from '../themed-text'
import { ThemedView } from '../themed-view'
import { Image } from 'expo-image'

const SignInPageHeader = ({
    title = "Welcome Back.",
    subtitle = "Sign in to continue to your account",
}: {
    title?: string
    subtitle?: string
}) => {
    const image = require("@/assets/images/SignInPage/sign-in-selection.png")
    return (
        <ThemedView className='flex flex-col gap-6'>
            <ThemedView className='flex'>
                <Image
                    source={image}
                    style={{ width: 50, height: 50 }}
                    contentFit="contain"
                />
            </ThemedView>
            <ThemedView className='flex flex-col gap-5'>
                <ThemedText style={{fontSize : 30}} className='text-[#F2F3F5] pb-1'>{title}</ThemedText>
                <ThemedText className='text-[#A3A8A5] text-xs'>{subtitle}</ThemedText>
            </ThemedView>
        </ThemedView>
    )
}

export default SignInPageHeader