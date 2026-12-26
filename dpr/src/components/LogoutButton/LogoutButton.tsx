import { Button } from '@/components/Button/Button'
import { useAppDispatch } from '@/hooks/use-redux'
import { resetStore } from '@/store/store'
import { useClerk } from '@clerk/expo'
import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { View } from 'react-native'

export function LogoutButton() {
  const { signOut } = useClerk()
  const queryClient = useQueryClient()
  const dispatch = useAppDispatch()
  const [loading, setLoading] = useState(false)

  const logout = async () => {
    setLoading(true)
    dispatch(resetStore())
    await signOut()
    queryClient.clear()
  }

  return (
    <View className="mt-4 w-full">
      <Button
        title="Log out"
        variant="outline"
        loading={loading}
        onPress={logout}
      />
    </View>
  )
}
