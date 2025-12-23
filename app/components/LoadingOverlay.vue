<script setup lang="ts">
const props = defineProps<{
  show: boolean
}>()
</script>

<template>
  <Transition
    enter-active-class="transition duration-500 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-500 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="show" class="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-md">
      <!-- Glow effect -->
      <div class="absolute w-64 h-64 bg-rose-500/20 blur-[100px] rounded-full animate-pulse"></div>
      
      <!-- Spinner -->
      <div class="relative w-24 h-24">
        <!-- Outer Ring -->
        <div class="absolute inset-0 border-4 border-rose-500/10 rounded-full"></div>
        <!-- Animated Ring -->
        <div class="absolute inset-0 border-4 border-t-rose-500 rounded-full animate-spin"></div>
        
        <!-- Center Icon -->
        <div class="absolute inset-0 flex items-center justify-center">
            <svg class="w-8 h-8 text-rose-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
        </div>
      </div>

      <!-- Text -->
      <div class="mt-8 space-y-2 text-center relative">
        <h2 class="text-xl font-black text-white tracking-widest uppercase italic italic">ភាពយន្តសេវី</h2>
        <p class="text-slate-500 text-xs font-bold tracking-[0.3em] uppercase animate-pulse">Preparing Feature...</p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
/* Custom spin with ease-in-out for a more "cinematic" feel */
.animate-spin {
  animation: spin 1s cubic-bezier(0.55, 0, 0.45, 1) infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
