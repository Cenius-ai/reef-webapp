<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const deviceStore = useDeviceStore()
const roomStore = useRoomStore()

// Fetch data on app mount (client-only fallback if SSR didn't cover it)
await Promise.all([deviceStore.fetchDevices(), roomStore.fetchRooms()])
</script>
