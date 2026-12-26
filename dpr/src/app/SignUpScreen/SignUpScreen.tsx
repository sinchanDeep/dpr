import AuthFormLayout from '@/components/AuthFormLayout/AuthFormLayout'
import SignInPageHeader from '@/components/SignInPageHeader/SignInPageHeader'
import { Button } from '@/components/Button/Button'
import { TextBox } from '@/components/TextBox/TextBox'
import { ThemedView } from '@/components/themed-view'
import { useLogin } from '@/hooks/useLogin'
import { router } from 'expo-router'
import { useState } from 'react'
import { Pressable, Text } from 'react-native'

const SignUpScreen = () => {
    const { needsCode, loading, error, register, verify } = useLogin()
    const [email, setEmail] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [otp, setOtp] = useState("")
    const [localError, setLocalError] = useState("")

    const onSubmit = () => {
        if (needsCode) {
            verify(otp)
            return
        }
        if (password !== confirmPassword) {
            setLocalError("Passwords do not match")
            return
        }
        setLocalError("")
        register(email, password, username)
    }

    const message = localError || error

    return (
        <AuthFormLayout>
                <SignInPageHeader
                    title="Create your account."
                    subtitle="Sign up to continue"
                />
                <ThemedView className='gap-3'>
                    {needsCode ? (
                        <TextBox
                            onChangeText={setOtp}
                            value={otp}
                            label='enter otp'
                            keyboardType='number-pad'
                        />
                    ) : (
                        <>
                            <TextBox
                                onChangeText={setEmail}
                                value={email}
                                label='email'
                                keyboardType='email-address'
                                autoCapitalize='none'
                                autoComplete='email'
                            />
                            <TextBox
                                onChangeText={setUsername}
                                value={username}
                                label='username'
                                autoCapitalize='none'
                                autoComplete='username'
                            />
                            <TextBox
                                onChangeText={setPassword}
                                value={password}
                                label='password'
                                secureTextEntry
                            />
                            <TextBox
                                onChangeText={setConfirmPassword}
                                value={confirmPassword}
                                label='confirm password'
                                secureTextEntry
                            />
                        </>
                    )}
                </ThemedView>
                {message ? <Text className='text-xs text-red-500'>{message}</Text> : null}
                <Button
                    title={needsCode ? "verify" : "Sign up"}
                    loading={loading}
                    disabled={needsCode ? !otp : !email || !username || !password || !confirmPassword}
                    onPress={onSubmit}
                />
                <Pressable onPress={() => router.back()}>
                    <Text className='text-[#A3A8A5] text-center'>
                        Already have an account? <Text className='text-[#9AA6FF] font-bold'>Sign in</Text>
                    </Text>
                </Pressable>
        </AuthFormLayout>
    )
}

export default SignUpScreen
