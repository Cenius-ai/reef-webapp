import { defineStore } from 'pinia'
import type { Room } from '~/server/data/types'

export const useRoomStore = defineStore('rooms', () => {
  const rooms = ref<Room[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchRooms(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const data = await $fetch<Room[]>('/api/rooms')
      rooms.value = data
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to load rooms'
      error.value = msg
    } finally {
      loading.value = false
    }
  }

  function getRoomById(id: number): Room | undefined {
    return rooms.value.find((r) => r.id === id)
  }

  return { rooms, loading, error, fetchRooms, getRoomById }
})
