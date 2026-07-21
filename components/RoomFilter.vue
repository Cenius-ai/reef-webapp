<script setup lang="ts">
import type { Room } from '~/server/data/types'

defineProps<{
  rooms: Room[]
  modelValue: number | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number | null]
}>()
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <button
      :class="[
        'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors',
        modelValue === null
          ? 'text-accent-fg'
          : 'text-muted hover:text-fg hover:bg-surface-alt',
      ]"
      :style="modelValue === null ? { backgroundColor: 'var(--color-accent)' } : {}"
      @click="emit('update:modelValue', null)"
    >
      All Rooms
    </button>
    <button
      v-for="room in rooms"
      :key="room.id"
      :class="[
        'rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors',
        modelValue === room.id
          ? 'text-accent-fg'
          : 'text-muted hover:text-fg hover:bg-surface-alt',
      ]"
      :style="modelValue === room.id ? { backgroundColor: 'var(--color-accent)' } : {}"
      @click="emit('update:modelValue', room.id)"
    >
      {{ room.name }}
    </button>
  </div>
</template>
