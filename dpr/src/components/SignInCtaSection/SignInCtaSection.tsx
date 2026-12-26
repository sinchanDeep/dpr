import React, { useState } from 'react'
import { Button } from '../Button/Button'
import { ThemedView } from '../themed-view'
import { router } from 'expo-router'
import { Pressable, Text, View } from 'react-native'
import { useAppSelector } from '@/hooks/use-redux'
import { useLogin } from '@/hooks/useLogin'
import { TextBox } from '../TextBox/TextBox'

const SignInCtaSection = () => {
    const { needsCode, loading, error, login, verify } = useLogin();
    const signIn = useAppSelector((state) => state.signIn);
    const [otp,setOtp] = useState<string>("");
    const [localError, setLocalError] = useState("");
    const logStatement = () => {
        if (!signIn.userName.trim()) {
            setLocalError("Enter your username or email.")
            return
        }
        if (!signIn.password) {
            setLocalError("Enter your password.")
            return
        }
        setLocalError("")
        login(signIn.userName.trim(), signIn.password)
    }
    const message = localError || error
  return (
    <ThemedView className='flex flex-col gap-12'>
        {
            needsCode 
            && 
            <TextBox
                onChangeText={(t) => setOtp(t)}
                label='enter otp'
            />
        }
        <View className='gap-3'>
            {message ? <Text className='text-xs text-red-500'>{message}</Text> : null}
            <Button
                title={needsCode ? "verify" : 'Sign in'}
                loading={loading}
                disabled={loading}
                onPress={() => {
                    if (needsCode) {
                        if (!otp.trim()) {
                            setLocalError("Enter the code from your email.")
                            return
                        }
                        setLocalError("")
                        verify(otp.trim())
                        return
                    }
                    logStatement()
                }}
            />
        </View>
        <View className='flex flex-row flex-1 justify-center items-center gap-3'>
            <View className='bg-gray-500 h-0.5 opacity-40 flex-1' />
            <Text className='text-[#A3A8A5] text-sm h-6'>
                or continue with
            </Text>
            <View className='bg-gray-500 h-0.5 opacity-40 flex-1' />
        </View>

        <View>
            <Button 
                title='Google'
                className='bg-[#F2F3F5]'
                variant='outline'
                disabled={false}
            />
        </View>
        <Pressable onPress={() => router.push("/SignUpScreen/SignUpScreen")}>
            <Text className='text-[#A3A8A5] text-center'>
                New here? <Text className='text-[#9AA6FF] font-bold'>Sign up</Text>
            </Text>
        </Pressable>
        
    </ThemedView>
    
  )
}

export default SignInCtaSection