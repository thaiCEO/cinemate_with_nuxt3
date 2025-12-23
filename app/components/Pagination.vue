<script setup lang="ts">
const props = defineProps<{
  currentPage: number
  totalPages: number
  accentColor: 'rose' | 'cyan' | 'amber' | 'indigo'
}>()

const emit = defineEmits(['change'])

const accentClasses = computed(() => {
    const maps = {
        rose: 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/20 text-white',
        cyan: 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-600/20 text-white',
        amber: 'bg-amber-600 hover:bg-amber-500 shadow-amber-600/20 text-white',
        indigo: 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/20 text-white'
    }
    return maps[props.accentColor]
})

const borderClasses = computed(() => {
    const maps = {
        rose: 'border-rose-500/30 text-rose-400 hover:bg-rose-500/10',
        cyan: 'border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10',
        amber: 'border-amber-500/30 text-amber-400 hover:bg-amber-500/10',
        indigo: 'border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10'
    }
    return maps[props.accentColor]
})
</script>

<template>
  <div class="flex items-center justify-center gap-2 mt-16">
    <!-- Prev -->
    <button 
      @click="$emit('change', currentPage - 1)"
      :disabled="currentPage === 1"
      class="p-4 rounded-2xl border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
    </button>

    <!-- Page Info -->
    <div class="flex items-center gap-1">
        <div 
            v-for="i in Math.min(5, totalPages)" 
            :key="i"
            class="hidden sm:block"
        >
            <button 
                @click="$emit('change', i)"
                class="w-12 h-12 rounded-2xl font-bold flex items-center justify-center transition-all border shrink-0"
                :class="currentPage === i ? accentClasses : borderClasses"
            >
                {{ i }}
            </button>
        </div>
        <span v-if="totalPages > 5" class="px-2 text-slate-600 font-bold hidden sm:inline">...</span>
        <button 
            v-if="totalPages > 5"
            @click="$emit('change', totalPages)"
            class="hidden sm:flex w-12 h-12 rounded-2xl font-bold items-center justify-center transition-all border shrink-0"
            :class="currentPage === totalPages ? accentClasses : borderClasses"
        >
            {{ totalPages > 500 ? 500 : totalPages }}
        </button>
    </div>

    <!-- Mobile Indicator -->
    <div class="sm:hidden px-4 font-bold text-slate-400">
        Page <span class="text-white">{{ currentPage }}</span> of {{ totalPages > 500 ? 500 : totalPages }}
    </div>

    <!-- Next -->
    <button 
      @click="$emit('change', currentPage + 1)"
      :disabled="currentPage >= (totalPages > 500 ? 500 : totalPages)"
      class="p-4 rounded-2xl border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
    </button>
  </div>
</template>
