import AuthFormLayout from '@/components/AuthFormLayout/AuthFormLayout'
import SignInPageHeader from '@/components/SignInPageHeader/SignInPageHeader'
import { Button } from '@/components/Button/Button'
import { TextBox } from '@/components/TextBox/TextBox'
import { ThemedView } from '@/components/themed-view'
import { useLogin } from '@/hooks/useLogin'
import { router } from 'expo-router'
import { useState } from 'react'
import { Pressable, Text } from 'react-native'

const ForgotPasswordScreen = () => {
    const { needsCode, loading, error, sendResetCode, confirmReset } = useLogin()
    const [email, setEmail] = useState("")
    const [otp, setOtp] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [localError, setLocalError] = useState("")

    const onSubmit = () => {
        if (!needsCode) {
            setLocalError("")
            sendResetCode(email)
            return
        }
        if (password !== confirmPassword) {
            setLocalError("Passwords do not match")
            return
        }
        setLocalError("")
        confirmReset(otp, password)
    }

    const message = localError || error

    return (
        <AuthFormLayout>
                <SignInPageHeader
                    title="Reset password."
                    subtitle="We'll email you a code to choose a new one"
                />
                <ThemedView className='gap-3'>
                    {needsCode ? (
                        <>
                            <TextBox
                                onChangeText={setOtp}
                                value={otp}
                                label='enter otp'
                                keyboardType='number-pad'
                            />
                            <TextBox
                                onChangeText={setPassword}
                                value={password}
                                label='new password'
                                secureTextEntry
                            />
                            <TextBox
                                onChangeText={setConfirmPassword}
                                value={confirmPassword}
                                label='confirm password'
                                secureTextEntry
                            />
                        </>
                    ) : (
                        <TextBox
                            onChangeText={setEmail}
                            value={email}
                            label='username or email'
                            keyboardType='email-address'
                            autoCapitalize='none'
                            autoComplete='email'
                        />
                    )}
                </ThemedView>
                {message ? <Text className='text-xs text-red-500'>{message}</Text> : null}
                <Button
                    title={needsCode ? "Reset password" : "Send code"}
                    loading={loading}
                    disabled={needsCode ? !otp || !password || !confirmPassword : !email}
                    onPress={onSubmit}
                />
                <Pressable onPress={() => router.back()}>
                    <Text className='text-[#A3A8A5] text-center'>
                        Remembered it? <Text className='text-[#9AA6FF] font-bold'>Sign in</Text>
                    </Text>
                </Pressable>
        </AuthFormLayout>
    )
}

export default ForgotPasswordScreen
