import { PageRenderer } from '@/components/page/DetailsPageRenderer/DetailsPageRenderer'
import { ThemedView } from '@/components/themed-view'
import { useQuery } from '@tanstack/react-query'
import { useLocalSearchParams } from 'expo-router'
import { ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { getDetailsPageData } from '../../utils/api'
import { ThemedText } from '@/components/themed-text'

const DetailPage = () => {
    const { id } = useLocalSearchParams<{ id?: string | string[] }>()
    const contentId = Array.isArray(id) ? id[0] ?? "" : id ?? ""

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["detailsPage", contentId],
        queryFn: () => getDetailsPageData(contentId),
        enabled: contentId.length > 0,
        staleTime: 60_000,
    })

    return (
        <ThemedView className='flex-1'>
            <SafeAreaView className='flex-1 p-2 bg-white dark:bg-[#0F0F14]'>
                <ScrollView className='bg-white dark:bg-[#0F0F14]'>
                    {
                        !contentId ? <ThemedText className='p-4'>Missing movie id.</ThemedText>
                        : isLoading ? <ThemedView className='flex-1 h-[100vh] justify-center items-center'><ThemedText>Loading....</ThemedText></ThemedView>
                        : isError ? <ThemedText className='p-4'>{error.message}</ThemedText>
                        : <PageRenderer sections={data ?? []} />
                    }
                </ScrollView>
            </SafeAreaView>
        </ThemedView>
    )
}

export default DetailPage