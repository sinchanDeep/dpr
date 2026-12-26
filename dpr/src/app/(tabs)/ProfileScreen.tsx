import { LogoutButton } from '@/components/LogoutButton/LogoutButton'
import { ThemedView } from '@/components/themed-view'
import { useUser } from '@clerk/expo'
import { Image } from 'expo-image'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const ProfileScreen = () => {
  const { isLoaded, user } = useUser()
  if (!isLoaded || !user) return null

  return (
    <SafeAreaView className="flex-1">
      <ThemedView className="flex-1 items-center gap-3 p-6">
        {user.imageUrl ? (
          <Image
            source={user.imageUrl}
            style={{ width: 96, height: 96, borderRadius: 48 }}
          />
        ) : null}
        <Text className="text-xl font-semibold text-[#F2F3F5]">
          {user.username ?? 'No name'}
        </Text>
        {/* {user.username ? (
          <Text className="text-[#A3A8A5]">@{user.username}</Text>
        ) : null} */}
        <Text className="text-[#A3A8A5]">
          {user.primaryEmailAddress?.emailAddress}
        </Text>
        {user.createdAt ? (
          <Text className="text-[#A3A8A5]">
            Joined {user.createdAt.toLocaleDateString()}
          </Text>
        ) : null}
        <LogoutButton />
      </ThemedView>
    </SafeAreaView>
  )
}

export default ProfileScreen
