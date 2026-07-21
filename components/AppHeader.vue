<template>
  <header
    class="sticky top-0 z-40 border-b bg-surface/90 backdrop-blur-sm"
    style="border-color: var(--color-border)"
  >
    <div class="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Logo / brand -->
      <NuxtLink to="/" class="flex items-center gap-2.5 font-semibold text-fg no-underline">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold"
          style="background-color: var(--color-accent); color: var(--color-accent-fg)"
          aria-hidden="true"
        >R</span>
        <span class="text-lg tracking-tight">Reef</span>
      </NuxtLink>

      <!-- Desktop nav -->
      <nav class="hidden items-center gap-6 sm:flex" aria-label="Main navigation">
        <NuxtLink to="/" class="text-sm font-medium text-muted transition-colors hover:text-fg">
          Dashboard
        </NuxtLink>
        <NuxtLink
          v-for="room in roomStore.rooms"
          :key="room.id"
          :to="`/rooms/${room.id}`"
          class="text-sm font-medium text-muted transition-colors hover:text-fg"
        >
          {{ room.name }}
        </NuxtLink>
      </nav>

      <!-- Right actions -->
      <div class="flex items-center gap-2">
        <button
          @click="toggleTheme"
          class="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-surface-alt"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <!-- Sun icon -->
          <svg
            v-if="isDark"
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <!-- Moon icon -->
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>

        <!-- Mobile hamburger -->
        <button
          class="flex h-9 w-9 items-center justify-center rounded-lg sm:hidden transition-colors hover:bg-surface-alt"
          @click="mobileOpen = !mobileOpen"
          :aria-expanded="mobileOpen"
          aria-label="Toggle navigation menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <line v-if="!mobileOpen" x1="3" y1="6" x2="21" y2="6" />
            <line v-if="!mobileOpen" x1="3" y1="12" x2="21" y2="12" />
            <line v-if="!mobileOpen" x1="3" y1="18" x2="21" y2="18" />
            <line v-if="mobileOpen" x1="18" y1="6" x2="6" y2="18" />
            <line v-if="mobileOpen" x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile drawer -->
    <Transition name="slide-down">
      <nav
        v-if="mobileOpen"
        class="border-t sm:hidden"
        style="border-color: var(--color-border)"
        aria-label="Mobile navigation"
      >
        <div class="flex flex-col gap-1 px-4 py-3">
          <NuxtLink
            to="/"
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-alt hover:text-fg"
            @click="mobileOpen = false"
          >
            Dashboard
          </NuxtLink>
          <NuxtLink
            v-for="room in roomStore.rooms"
            :key="room.id"
            :to="`/rooms/${room.id}`"
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-alt hover:text-fg"
            @click="mobileOpen = false"
          >
            {{ room.name }}
          </NuxtLink>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const colorMode = useColorMode()
const roomStore = useRoomStore()

const isDark = computed(() => colorMode.value === 'dark')
const mobileOpen = ref(false)

function toggleTheme(): void {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}

// Close mobile menu on route change
const route = useRoute()
watch(() => route.path, () => {
  mobileOpen.value = false
})
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 180ms ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  max-height: 0;
  overflow: hidden;
}
.slide-down-enter-to,
.slide-down-leave-from {
  opacity: 1;
  max-height: 500px;
}
</style>
