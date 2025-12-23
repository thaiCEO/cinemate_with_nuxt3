<script setup lang="ts">
import type { Movie } from '~/types/tmdb'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits(['update:modelValue', 'close'])

const movies = ref<Movie[]>([])
const isSearching = ref(false)

// Use a debounced search or watch the query
watch(() => props.modelValue, async (newQuery) => {
  if (!newQuery || newQuery.length < 2) {
    movies.value = []
    return
  }
  
  isSearching.value = true
  try {
    const { data } = await useFetch<{ results: Movie[] }>(`/api/movies/search?q=${newQuery}`)
    movies.value = data.value?.results.slice(0, 6) || []
  } catch (e) {
    console.error('Search failed', e)
  } finally {
    isSearching.value = false
  }
})

const close = () => {
    emit('update:modelValue', '')
    emit('close')
}
</script>

<template>
  <div v-if="modelValue" class="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 sm:px-6">
    <!-- Backdrop -->
    <div class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" @click="close"></div>
    
    <!-- Modal Content -->
    <div class="relative w-full max-w-2xl bg-[#0F172A]/90 backdrop-blur-2xl border border-slate-800 rounded-[2.5rem] shadow-2xl shadow-rose-500/10 overflow-hidden animate-in fade-in zoom-in duration-300">
      <!-- Search Header -->
      <div class="p-6 border-b border-slate-800 flex items-center gap-4">
        <svg class="w-6 h-6 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input 
          :value="modelValue"
          @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
          type="text" 
          placeholder="Type to search movies..."
          class="flex-1 bg-transparent border-none text-xl text-white placeholder-slate-500 focus:ring-0 outline-none"
          autoFocus
        />
        <button @click="close" class="p-2 hover:bg-white/5 rounded-full transition-colors">
          <svg class="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Results Body -->
      <div class="max-h-[60vh] overflow-y-auto custom-scrollbar p-4">
        <div v-if="isSearching" class="flex items-center justify-center py-12">
            <div class="w-8 h-8 border-2 border-rose-500/20 border-t-rose-500 rounded-full animate-spin"></div>
        </div>
        
        <div v-else-if="movies.length > 0" class="grid gap-3">
          <NuxtLink 
            v-for="movie in movies" 
            :key="movie.id" 
            :to="`/movies/${movie.id}`"
            class="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all group"
            @click="close"
          >
            <div class="w-14 h-20 rounded-xl overflow-hidden bg-slate-800 flex-shrink-0 shadow-lg">
              <img 
                v-if="movie.poster_path"
                :src="`https://image.tmdb.org/t/p/w92${movie.poster_path}`" 
                class="w-full h-full object-cover transition-transform group-hover:scale-110" 
              />
              <div v-else class="w-full h-full flex items-center justify-center text-[10px] text-slate-600 font-bold p-1 text-center">No Art</div>
            </div>
            <div class="flex-1">
              <h4 class="font-bold text-white group-hover:text-rose-400 transition-colors">{{ movie.title }}</h4>
              <p class="text-xs text-slate-500 mt-1">{{ movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A' }} • Rating: {{ movie.vote_average.toFixed(1) }}</p>
            </div>
          </NuxtLink>
        </div>

        <div v-else-if="modelValue.length >= 2" class="text-center py-12">
          <div class="w-16 h-16 bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-4 text-slate-600">
            <svg class="w-8 h-8 font-thin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
          <p class="text-slate-500 font-medium">No results found for "{{ modelValue }}"</p>
        </div>
      </div>

      <!-- Footer Help -->
      <div class="p-4 bg-white/5 border-t border-slate-800/50 flex justify-between items-center px-6">
        <span class="text-[10px] font-bold text-slate-600 tracking-widest uppercase">Quick Search Results</span>
        <div class="flex gap-4 text-[10px] text-slate-500 font-medium">
            <span>ESC to close</span>
            <span>ENTER to view</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #1E293B;
  border-radius: 10px;
}
</style>
