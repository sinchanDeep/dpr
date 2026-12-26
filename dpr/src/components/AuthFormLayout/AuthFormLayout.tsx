import { ThemedView } from '@/components/themed-view'
import { type ReactNode } from 'react'
import { KeyboardAvoidingView, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const AuthFormLayout = ({ children }: { children: ReactNode }) => {
    return (
        <SafeAreaView className='flex-1' edges={['top', 'left', 'right']}>
            <KeyboardAvoidingView className='flex-1' behavior='padding'>
                <ScrollView
                    className='flex-1'
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps='handled'
                    keyboardDismissMode='on-drag'
                    showsVerticalScrollIndicator={false}
                >
                    <ThemedView className='m-4 mt-12 p-2 pb-8 flex-col gap-5'>
                        {children}
                    </ThemedView>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default AuthFormLayout
