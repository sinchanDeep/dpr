import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { VideoTrack } from 'expo-video'
import React, { useEffect, useMemo } from 'react'
import { Pressable } from 'react-native'
import { PlayerEvents } from '@/events/PlayerEvents'
import { useAppDispatch, useAppSelector } from '@/hooks/use-redux'
import { updateQuality } from '@/store/slices/PlayerSlice'

type QualityOption = { id: string; text: string }

const TIERS: (QualityOption & { minHeight: number })[] = [
  { id: '4k',     text: '4K Ultra HD',          minHeight: 2160 },
  { id: 'fullHd', text: 'Full HD (up to 1080p)', minHeight: 1080 },
  { id: 'hd',     text: 'HD (up to 720p)',       minHeight: 720 },
  { id: 'sd',     text: 'SD (up to 480p)',       minHeight: 480 },
]

const TOLERANCE = 10

const AUTO: QualityOption = { id: 'auto', text: 'Auto' }
const DATA_SAVER: QualityOption = { id: 'dataSaver', text: 'Data saver' }

const QualityComponent = ({ resolutions }: { resolutions: VideoTrack[] }) => {
  const dispatch = useAppDispatch()
  const selectedQuality = useAppSelector((s) => s.player.selectedQuality) as QualityOption

  const options = useMemo<QualityOption[]>(() => {
    const heights = resolutions
      .filter((t) => t.isSupported && t.size)
      .map((t) => t.size.height)
    const maxHeight = Math.max(0, ...heights)

    const tiers = TIERS
      .filter((t) => maxHeight >= t.minHeight - TOLERANCE)
      .map(({ id, text }) => ({ id, text }))

    return [AUTO, ...tiers, DATA_SAVER]
  }, [resolutions])

  useEffect(() => {
    PlayerEvents.emit('resolutionSelected', selectedQuality)
  }, [selectedQuality?.id])

  return (
    <ThemedView className="bg-none gap-6">
      {options.map((option) => {
        const selected = option.id === selectedQuality?.id
        return (
          <Pressable
            key={option.id}
            className="flex-row gap-3 items-center"
            onPress={() => dispatch(updateQuality({ id: option.id, text: option.text }))}
          >
            <ThemedText className={`${selected ? 'text-white' : 'text-[#9c9797]'} text-lg`}>
              {option.text}
            </ThemedText>
            {option.id === 'auto' && (
              <ThemedText className="text-[#bcb1b1] text-sm">
                Recommended for best experience
              </ThemedText>
            )}
          </Pressable>
        )
      })}
    </ThemedView>
  )
}

export default QualityComponent