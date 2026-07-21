<script setup lang="ts">
import type { Device } from '~/server/data/types'

defineProps<{
  device: Device
  roomName: string
}>()
</script>

<template>
  <div class="card space-y-4 p-5">
    <!-- Header row with icon + name -->
    <div class="flex items-center gap-4">
      <div
        class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
        :style="{ backgroundColor: device.isOn ? 'var(--color-accent-muted)' : 'var(--color-border)' }"
        aria-hidden="true"
      >
        <component
          :is="device.type === 'light' ? 'IconLamp' : device.type === 'thermostat' ? 'IconThermometer' : device.type === 'sensor' ? 'IconEye' : device.type === 'fan' ? 'IconFan' : 'IconPower'"
          class="h-7 w-7"
          :style="{ color: device.isOn ? 'var(--color-accent)' : 'var(--color-muted)' }"
        />
      </div>
      <div class="min-w-0">
        <h1 class="truncate text-xl font-semibold text-fg">{{ device.name }}</h1>
        <p class="text-sm text-muted">{{ roomName }} · {{ device.manufacturer }}</p>
      </div>
    </div>

    <!-- Detail grid -->
    <dl class="grid grid-cols-2 gap-3 text-sm">
      <div>
        <dt class="text-xs font-medium text-muted uppercase tracking-wide">Model</dt>
        <dd class="mt-0.5 text-fg tabular-nums">{{ device.model }}</dd>
      </div>
      <div>
        <dt class="text-xs font-medium text-muted uppercase tracking-wide">Type</dt>
        <dd class="mt-0.5 capitalize text-fg">{{ device.type }}</dd>
      </div>
      <div>
        <dt class="text-xs font-medium text-muted uppercase tracking-wide">Wattage</dt>
        <dd class="mt-0.5 text-fg tabular-nums">{{ device.wattage ?? '—' }} W</dd>
      </div>
      <div>
        <dt class="text-xs font-medium text-muted uppercase tracking-wide">Firmware</dt>
        <dd class="mt-0.5 text-fg tabular-nums">{{ device.firmwareVersion ?? '—' }}</dd>
      </div>
      <div class="col-span-2">
        <dt class="text-xs font-medium text-muted uppercase tracking-wide">Status</dt>
        <dd class="mt-0.5 flex items-center gap-1.5">
          <span
            class="inline-flex h-2 w-2 rounded-full"
            :style="{ backgroundColor: device.isOn ? 'var(--color-success)' : 'var(--color-border)' }"
            aria-hidden="true"
          />
          <span class="text-fg font-medium">{{ device.isOn ? 'On' : 'Off' }}</span>
        </dd>
      </div>
      <div v-if="device.lastToggled" class="col-span-2">
        <dt class="text-xs font-medium text-muted uppercase tracking-wide">Last toggled</dt>
        <dd class="mt-0.5 text-fg">{{ new Date(device.lastToggled).toLocaleString() }}</dd>
      </div>
    </dl>
  </div>
</template>
