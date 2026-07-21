<template>
  <div class="flex min-h-screen flex-col" :data-theme="$colorMode.value">
    <AppHeader />
    <main class="flex-1">
      <div class="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <slot />
      </div>
    </main>
    <!-- Toast container -->
    <TransitionGroup
      tag="div"
      name="toast"
      class="pointer-events-none fixed bottom-6 right-6 z-50 flex flex-col gap-2"
    >
      <div
        v-for="t in toasts"
        :key="t.id"
        class="pointer-events-auto animate-slide-up rounded-card border px-4 py-3 text-sm shadow-lg"
        :class="toastClass(t.type)"
        role="alert"
      >
        {{ t.message }}
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
const { toasts } = useToast()

function toastClass(type: string): string {
  const map: Record<string, string> = {
    error: 'border-danger/30 bg-danger/10 text-danger',
    success: 'border-success/30 bg-success/10 text-success',
    info: 'border-accent/30 bg-accent-muted text-accent',
  }
  return map[type] ?? map.info
}
</script>
