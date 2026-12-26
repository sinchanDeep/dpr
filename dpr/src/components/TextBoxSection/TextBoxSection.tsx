import React, { useState } from 'react'
import { ThemedView } from '../themed-view'
import { TextBox } from '../TextBox/TextBox'
import { router } from 'expo-router'
import { Pressable, Text } from 'react-native'
import { signInType, writeToPassword, writeToUserName } from '@/store/slices/SignInSlice'
import { useAppDispatch, useAppSelector } from '@/hooks/use-redux'

const TextBoxSection = () => {
    const signInData = useAppSelector((state) => state.signIn)
    const [loginInfo,setLoginInfo] = useState<signInType>({
        userName : "",
        password : ""
    });
    const dispatch = useAppDispatch();
    const onUserNameChange = (u : string) => {
        dispatch(writeToUserName(u));
    }
    const onPasswordChange = (p : string) => {
        dispatch(writeToPassword(p));
    }
  return (
    <ThemedView className='gap-3'>
        <TextBox
            onChangeText={(t) => dispatch(writeToUserName(t))}
            value={signInData.userName}
            label='username or email'
            keyboardType='email-address'
            autoCapitalize='none'
            autoComplete='email'
        />
        <TextBox
            onChangeText={(t) => dispatch(writeToPassword(t))}
            label='password'
            value={signInData.password}
            secureTextEntry
            autoCapitalize='none'
            autoComplete='password'
        />
        <Pressable onPress={() => router.push("/ForgotPasswordScreen/ForgotPasswordScreen")}>
            <Text className='text-[#9AA6FF] self-end font-bold'>Forgot Password?</Text>
        </Pressable>
    </ThemedView>
  )
}

export default TextBoxSection