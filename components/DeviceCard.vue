<script setup lang="ts">
import { resolveComponent } from 'vue'
import type { Device } from '~/server/data/types'

const props = defineProps<{ device: Device }>()
const emit = defineEmits<{ toggled: [id: number] }>()

const { toggleDevice } = useDeviceStore()
const { addToast } = useToast()

const toggling = ref(false)

async function handleToggle(): Promise<void> {
  toggling.value = true
  try {
    await toggleDevice(props.device.id)
    emit('toggled', props.device.id)
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Toggle failed — please try again'
    addToast(msg, 'error')
  } finally {
    toggling.value = false
  }
}

const iconMap: Record<string, string> = {
  light: 'IconLamp',
  switch: 'IconPower',
  thermostat: 'IconThermometer',
  sensor: 'IconEye',
  plug: 'IconPlug',
  fan: 'IconFan',
}

const deviceIcon = computed(() => iconMap[props.device.type] ?? 'IconPower')

const iconBgClass = computed(() => props.device.isOn ? 'bg-accent/15' : '')
const iconColorClass = computed(() => props.device.isOn ? 'text-accent' : 'text-muted')
</script>

<template>
  <div
    class="card group flex items-center gap-4 px-4 py-3.5 transition-shadow hover:shadow-sm"
    role="listitem"
  >
    <div
      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
      :class="iconBgClass"
      aria-hidden="true"
    >
      <component :is="deviceIcon" class="h-5 w-5" :class="iconColorClass" />
    </div>
    <div class="min-w-0 flex-1">
      <NuxtLink
        :to="`/devices/${device.id}`"
        class="block truncate text-sm font-semibold text-fg no-underline hover:text-accent transition-colors"
      >
        {{ device.name }}
      </NuxtLink>
      <p class="truncate text-xs text-muted">
        {{ device.manufacturer }} {{ device.model }}
      </p>
    </div>
    <button
      type="button"
      role="switch"
      :aria-checked="device.isOn"
      :aria-label="`Toggle ${device.name}`"
      class="toggle-track shrink-0"
      :data-state="device.isOn ? 'on' : 'off'"
      :disabled="toggling"
      @click.stop="handleToggle"
    >
      <span class="toggle-thumb" aria-hidden="true" />
    </button>
  </div>
</template>
