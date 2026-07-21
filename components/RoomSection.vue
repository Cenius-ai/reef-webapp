<script setup lang="ts">
import type { Device } from '~/server/data/types'

const props = defineProps<{
  room: { id: number; name: string; icon: string }
  devices: Device[]
}>()

const emit = defineEmits<{
  toggled: [id: number]
}>()

const collapsed = ref(false)
</script>

<template>
  <section>
    <!-- Room header -->
    <button
      class="mb-3 flex w-full items-center gap-2 text-left"
      @click="collapsed = !collapsed"
      :aria-expanded="!collapsed"
    >
      <h2 class="text-base font-semibold text-fg tracking-tight">
        <NuxtLink
          :to="`/rooms/${room.id}`"
          class="text-fg no-underline hover:text-accent transition-colors"
          @click.stop
        >
          {{ room.name }}
        </NuxtLink>
      </h2>
      <span class="text-xs text-muted tabular-nums">{{ devices.length }}</span>
      <svg
        class="ml-auto h-4 w-4 text-muted transition-transform duration-150"
        :class="{ 'rotate-180': !collapsed }"
        xmlns="http://www.w3.org/2000/svg"
        width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>

    <!-- Device cards -->
    <div v-if="!collapsed" class="space-y-2">
      <DeviceCard
        v-for="device in devices"
        :key="device.id"
        :device="device"
        @toggled="emit('toggled', $event)"
      />
    </div>
  </section>
</template>
