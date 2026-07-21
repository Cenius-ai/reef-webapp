import { defineStore } from 'pinia'
import type { Device } from '~/server/data/types'

export const useDeviceStore = defineStore('devices', () => {
  const devices = ref<Device[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchDevices(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const data = await $fetch<Device[]>('/api/devices')
      devices.value = data
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to load devices'
      error.value = msg
    } finally {
      loading.value = false
    }
  }

  function getDeviceById(id: number): Device | undefined {
    return devices.value.find((d) => d.id === id)
  }

  function getDevicesByRoom(roomId: number): Device[] {
    return devices.value.filter((d) => d.roomId === roomId)
  }

  async function toggleDevice(deviceId: number): Promise<void> {
    const device = devices.value.find((d) => d.id === deviceId)
    if (!device) return

    const previousState = device.isOn
    // Optimistic update
    device.isOn = !previousState
    device.lastToggled = new Date().toISOString()

    try {
      await $fetch<Device>(`/api/devices/${deviceId}/toggle`, { method: 'POST' })
    } catch (e: unknown) {
      // Revert on failure
      device.isOn = previousState
      const msg = e instanceof Error ? e.message : 'Toggle failed — please try again'
      throw new Error(msg)
    }
  }

  return {
    devices,
    loading,
    error,
    fetchDevices,
    getDeviceById,
    getDevicesByRoom,
    toggleDevice,
  }
})
