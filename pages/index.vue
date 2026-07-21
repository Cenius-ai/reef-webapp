<template>
  <div>
    <!-- Page heading -->
    <div class="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight text-fg">Dashboard</h1>
        <p class="text-sm text-muted">Monitor and control your smart home devices</p>
      </div>
      <!-- Stats pill -->
      <div class="mt-2 flex items-center gap-1.5 text-xs text-muted sm:mt-0">
        <span
          class="inline-flex h-2 w-2 rounded-full"
          style="background-color: var(--color-success)"
          aria-hidden="true"
        />
        {{ onlineCount }} of {{ deviceStore.devices.length }} devices online
      </div>
    </div>

    <!-- Room filter -->
    <RoomFilter v-model="selectedRoomId" :rooms="roomStore.rooms" class="mb-6" />

    <!-- Loading skeleton -->
    <div v-if="deviceStore.loading" class="space-y-5">
      <div v-for="n in 3" :key="n" class="space-y-3">
        <div class="h-5 w-32 animate-pulse rounded" style="background: var(--color-border)" />
        <div
          v-for="m in 3"
          :key="m"
          class="card flex items-center gap-4 px-4 py-3.5"
        >
          <div class="h-10 w-10 animate-pulse rounded-lg" style="background: var(--color-border)" />
          <div class="flex-1 space-y-2">
            <div class="h-4 w-36 animate-pulse rounded" style="background: var(--color-border)" />
            <div class="h-3 w-24 animate-pulse rounded" style="background: var(--color-border)" />
          </div>
          <div class="h-6 w-11 animate-pulse rounded-full" style="background: var(--color-border)" />
        </div>
      </div>
    </div>

    <!-- Error state -->
    <div v-else-if="deviceStore.error" class="card flex flex-col items-center gap-3 px-6 py-12 text-center">
      <p class="text-sm text-muted">{{ deviceStore.error }}</p>
      <button
        class="rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-surface-alt"
        style="color: var(--color-accent)"
        @click="deviceStore.fetchDevices()"
      >
        Try again
      </button>
    </div>

    <!-- Empty state -->
    <div v-else-if="filteredRooms.length === 0" class="card flex flex-col items-center gap-3 px-6 py-12 text-center">
      <p class="text-sm text-muted">
        {{ selectedRoomId ? 'No devices in this room.' : 'No devices found.' }}
      </p>
      <button
        v-if="selectedRoomId"
        class="rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-surface-alt"
        style="color: var(--color-accent)"
        @click="selectedRoomId = null"
      >
        Show all devices
      </button>
    </div>

    <!-- Device list grouped by room -->
    <div v-else class="space-y-5">
      <RoomSection
        v-for="room in filteredRooms"
        :key="room.id"
        :room="room"
        :devices="deviceStore.getDevicesByRoom(room.id)"
        @toggled="onToggled"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Room } from '~/server/data/types'

const deviceStore = useDeviceStore()
const roomStore = useRoomStore()

const selectedRoomId = ref<number | null>(null)

const onlineCount = computed(() => deviceStore.devices.filter((d) => d.isOn).length)

const filteredRooms = computed<Room[]>(() => {
  if (selectedRoomId.value) {
    const room = roomStore.getRoomById(selectedRoomId.value)
    return room ? [room] : []
  }
  return roomStore.rooms
})

function onToggled(_deviceId: number): void {
  // Trigger reactivity update
}
</script>
