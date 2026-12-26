import React, { useState } from 'react'
import { ThemedView } from '../themed-view'
import { DetailsPageItem } from '@/Types/page'
import { ThemedText } from '../themed-text'
import { FlatList, Image } from 'react-native'

const CastImage = ({ imageUrl, width, height, borderRadius }: {
  imageUrl: string
  width: number
  height: number
  borderRadius: number
}) => {
  const [imageError, setImageError] = useState(false)
  const hasUri = imageUrl.trim().length > 0

  return (
    <Image
      source={
        imageError || !hasUri
          ? require('@/assets/images/casts_fallback.png')
          : { uri: imageUrl }
      }
      onError={() => setImageError(true)}
      style={{ width, height, borderRadius }}
    />
  )
}

const ListComponent = ({
  section,
  height,
  width,
  borderRadius,
}: {
  section: DetailsPageItem
  height?: number
  width?: number
  borderRadius?: number
}) => {
  const title = section.movieTitle
  const isMlt = Boolean(section.mlt)
  const data: { id: string; imageUrl: string; name?: string; title?: string }[] = isMlt
    ? (section.mlt ?? []).map((item) => ({
        id: item.id,
        title: item.title,
        imageUrl: item.imageUrl,
      }))
    : (section.cast ?? []).map((item) => ({
        id: item.id,
        name: item.name,
        imageUrl: item.imageUrl,
      }))
  const defaultRadius = isMlt ? 12 : 40
  const defaultWidth = isMlt ? 100 : 80

  return (
    <ThemedView className="p-3 gap-3">
      <ThemedText className="text-xl text-[#d9d9e6] mr-4">
        {title}
      </ThemedText>

      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const label = item.name ?? item.title ?? "";

          return (
            <ThemedView className="mr-3 flex items-center gap-1">
              <CastImage
                imageUrl={item.imageUrl}
                width={width ?? defaultWidth}
                height={height ?? 80}
                borderRadius={borderRadius ?? defaultRadius}
              />

              <ThemedText className="w-20">
                {label}
              </ThemedText>
            </ThemedView>
          );
        }}
      />
    </ThemedView>
  )
}

export default ListComponent