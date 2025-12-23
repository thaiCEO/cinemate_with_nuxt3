<script setup lang="ts">
import type { Series } from '~/types/tmdb'

const props = defineProps<{
  series: Series
}>()

const { isFavorite, toggleFavorite } = useFavorites()

const imageUrl = computed(() => {
  return props.series.poster_path 
    ? `https://image.tmdb.org/t/p/w500${props.series.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image'
})
const ratingColor = computed(() => {
  if (props.series.vote_average >= 7.5) return 'text-emerald-400'
  if (props.series.vote_average >= 5) return 'text-amber-400'
  return 'text-rose-400'
})

const formattedDate = computed(() => {
  if (!props.series.first_air_date) return 'N/A'
  return new Date(props.series.first_air_date).getFullYear()
})
</script>

<template>
  <NuxtLink :to="`/series/${series.id}`" class="group relative bg-slate-900 rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-cyan-500/20 hover:-translate-y-2 border border-slate-800 hover:border-cyan-500/50 w-[150px] sm:w-[180px] md:w-[200px] shrink-0 snap-start block">
    <!-- Image Container -->
    <div class="aspect-[2/3] overflow-hidden relative">
      <img 
        :src="imageUrl" 
        :alt="series.name"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      
      <!-- Overlay Gradient -->
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>

      <!-- Favorite Button -->
      <button 
        @click.prevent="toggleFavorite(series, 'tv')"
        class="absolute top-3 left-3 w-8 h-8 flex items-center justify-center rounded-lg backdrop-blur-md border border-white/10 transition-all active:scale-95 group/heart"
        :class="isFavorite(series.id) ? 'bg-cyan-500 text-white' : 'bg-slate-900/60 text-white/70 hover:text-white'"
      >
        <svg class="w-4 h-4 transition-transform group-hover/heart:scale-120" :class="{ 'fill-current': isFavorite(series.id) }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      <!-- Rating Badge -->
      <div class="absolute top-3 right-3 px-2 py-1 bg-slate-900/80 backdrop-blur-md rounded-lg border border-slate-700 flex items-center gap-1 shadow-xl">
        <svg class="w-3 h-3 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        <span class="text-xs font-bold" :class="ratingColor">{{ series.vote_average.toFixed(1) }}</span>
      </div>
    </div>

    <!-- Content -->
    <div class="p-4 relative">
      <h3 class="text-sm font-bold text-white line-clamp-1 group-hover:text-cyan-400 transition-colors duration-300">
        {{ series.name }}
      </h3>
      <div class="flex items-center justify-between mt-2">
        <span class="text-[10px] font-medium text-slate-500 uppercase tracking-wider">{{ formattedDate }}</span>
        <div class="text-[10px] font-bold text-cyan-500 hover:text-cyan-400 transition-colors flex items-center gap-1 group/btn">
          ព័ត៌មានលម្អិត
          <svg class="w-2 h-2 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<style scoped>
/* Custom curve for a smoother transition */
.group:hover {
  transition-timing-function: cubic-bezier(0.33, 1, 0.68, 1);
}
</style>
