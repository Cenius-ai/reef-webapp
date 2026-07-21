<script setup lang="ts">
const route = useRoute()
const deviceStore = useDeviceStore()
const roomStore = useRoomStore()
const { addToast } = useToast()

const deviceId = computed(() => Number(route.params.id))
const toggling = ref(false)

// Ensure data
if (!deviceStore.devices.length) await deviceStore.fetchDevices()
if (!roomStore.rooms.length) await roomStore.fetchRooms()

const device = computed(() => deviceStore.getDeviceById(deviceId.value))
const room = computed(() => {
  if (!device.value) return undefined
  return roomStore.getRoomById(device.value.roomId)
})

async function handleToggle() {
  if (!device.value) return
  toggling.value = true
  try {
    await deviceStore.toggleDevice(device.value.id)
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Toggle failed'
    addToast(msg, 'error')
  } finally {
    toggling.value = false
  }
}

useHead(() => ({
  title: device.value ? `${device.value.name} — Reef` : 'Device — Reef',
}))
</script>

<template>
  <div>
    <NuxtLink
      to="/"
      class="mb-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg transition-colors"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>
      All Devices
    </NuxtLink>

    <!-- Not found -->
    <div v-if="!device" class="card flex flex-col items-center gap-3 px-6 py-12 text-center">
      <p class="text-lg font-medium text-fg">Device not found</p>
      <p class="text-sm text-muted">This device may have been removed.</p>
      <NuxtLink to="/" class="text-sm font-medium text-accent hover:underline">Back to Dashboard</NuxtLink>
    </div>

    <template v-else>
      <DeviceInfo :device="device" :room-name="room?.name ?? 'Unknown'" />

      <!-- Large toggle area -->
      <div class="card mt-6 flex items-center justify-between p-5">
        <div>
          <p class="text-sm font-medium text-fg">Power</p>
          <p class="text-xs text-muted mt-0.5">
            {{ device.isOn ? 'Device is running' : 'Device is off' }}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          :aria-checked="device.isOn"
          :aria-label="`Toggle ${device.name}`"
          class="toggle-track scale-125"
          :data-state="device.isOn ? 'on' : 'off'"
          :disabled="toggling"
          @click="handleToggle"
        >
          <span class="toggle-thumb" aria-hidden="true" />
        </button>
      </div>
    </template>
  </div>
</template>
