<script setup lang="ts">
const route = useRoute()
const deviceStore = useDeviceStore()
const roomStore = useRoomStore()
const { addToast } = useToast()

const roomId = computed(() => Number(route.params.id))
const togglingId = ref<number | null>(null)

if (!deviceStore.devices.length) await deviceStore.fetchDevices()
if (!roomStore.rooms.length) await roomStore.fetchRooms()

const room = computed(() => roomStore.getRoomById(roomId.value))
const roomDevices = computed(() => deviceStore.getDevicesByRoom(roomId.value))
const onlineCount = computed(() => roomDevices.value.filter((d) => d.isOn).length)

async function onToggled(deviceId: number) {
  // handled optimistically in store
}

useHead(() => ({
  title: room.value ? `${room.value.name} — Reef` : 'Room — Reef',
}))
</script>

<template>
  <div>
    <NuxtLink
      to="/"
      class="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg transition-colors"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>
      Dashboard
    </NuxtLink>

    <!-- Not found -->
    <div v-if="!room" class="card flex flex-col items-center gap-3 px-6 py-12 text-center">
      <p class="text-lg font-medium text-fg">Room not found</p>
      <p class="text-sm text-muted">This room may have been removed.</p>
      <NuxtLink to="/" class="text-sm font-medium text-accent hover:underline">Back to Dashboard</NuxtLink>
    </div>

    <template v-else>
      <!-- Room header -->
      <div class="mb-6">
        <h1 class="text-2xl font-semibold tracking-tight text-fg">{{ room.name }}</h1>
        <p class="mt-2 text-sm text-muted">
          {{ roomDevices.length }} devices &middot; {{ onlineCount }} online
        </p>
      </div>

      <!-- Stats -->
      <div class="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div class="card p-4">
          <p class="text-xs font-medium text-muted uppercase tracking-wide">Devices</p>
          <p class="mt-1 text-xl font-semibold tabular-nums text-fg">{{ roomDevices.length }}</p>
        </div>
        <div class="card p-4">
          <p class="text-xs font-medium text-muted uppercase tracking-wide">Online</p>
          <p class="mt-1 text-xl font-semibold tabular-nums text-success">{{ onlineCount }}</p>
        </div>
        <div class="card p-4">
          <p class="text-xs font-medium text-muted uppercase tracking-wide">Offline</p>
          <p class="mt-1 text-xl font-semibold tabular-nums text-muted">
            {{ roomDevices.length - onlineCount }}
          </p>
        </div>
      </div>

      <!-- Device list -->
      <div v-if="!roomDevices.length" class="card flex flex-col items-center gap-3 px-6 py-12 text-center">
        <p class="text-lg font-medium text-fg">No devices</p>
        <p class="text-sm text-muted">This room has no smart devices yet.</p>
      </div>
      <div v-else class="space-y-2">
        <DeviceCard
          v-for="device in roomDevices"
          :key="device.id"
          :device="device"
          @toggled="onToggled"
        />
      </div>
    </template>
  </div>
</template>
