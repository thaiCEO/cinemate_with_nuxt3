<script setup lang="ts">
import type { TmdbResponse, TmdbSeriesResponse } from '~/types/tmdb'

// Fetching movies and series from our internal API proxy
const { data: movieData, pending: moviesPending, error: moviesError } = await useFetch<TmdbResponse>('/api/movies/discover')
const { data: seriesData, pending: seriesPending, error: seriesError } = await useFetch<TmdbSeriesResponse>('/api/series/discover')

const movies = computed(() => movieData.value?.results || [])
const series = computed(() => seriesData.value?.results || [])
const featuredMovie = computed(() => movies.value[0] || null)

const heroBgStyle = computed(() => {
  if (!featuredMovie.value?.backdrop_path) return {}
  return {
    backgroundImage: `linear-gradient(to top, #0F172A 10%, transparent 90%), url(https://image.tmdb.org/t/p/original${featuredMovie.value.backdrop_path})`
  }
})
</script>

<template>
  <div class="space-y-12 pb-20">
    <!-- Hero Section -->
    <section 
      v-if="featuredMovie"
      class="relative -mx-4 sm:-mx-6 lg:-mx-8 -mt-10 h-[70vh] flex items-end px-4 sm:px-6 lg:px-8 pb-16 bg-cover bg-center transition-all duration-1000"
      :style="heroBgStyle"
    >
      <div class="max-w-3xl space-y-6">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-bold tracking-widest uppercase">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </span>
          ពិសេសថ្ងៃនេះ
        </div>
        
        <h1 class="text-5xl md:text-7xl font-black tracking-tighter text-white drop-shadow-2xl">
          {{ featuredMovie.title }}
        </h1>
        
        <p class="text-lg text-slate-300 line-clamp-3 max-w-2xl leading-relaxed drop-shadow">
          {{ featuredMovie.overview }}
        </p>

        <div class="flex flex-wrap gap-4 pt-4">
          <NuxtLink :to="`/movies/${featuredMovie.id}`" class="px-8 py-4 bg-rose-600 hover:bg-rose-500 text-white rounded-2xl font-bold flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-rose-600/20">
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            ទស្សនាឥឡូវនេះ
          </NuxtLink>
          <NuxtLink :to="`/movies/${featuredMovie.id}`" class="px-8 py-4 bg-slate-800/60 hover:bg-slate-700/80 backdrop-blur-md text-white rounded-2xl font-bold border border-slate-700 transition-all hover:scale-105 active:scale-95">
            មើលព័ត៌មានលម្អិត
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Content Sections -->
    <div v-if="moviesPending && seriesPending" class="flex flex-col items-center justify-center py-20 gap-4">
      <div class="w-12 h-12 border-4 border-rose-500/20 border-t-rose-500 rounded-full animate-spin"></div>
      <p class="text-slate-500 font-medium animate-pulse">កំពុងទាញយកទិន្នន័យដ៏អស្ចារ្យ...</p>
    </div>

    <div v-else-if="moviesError || seriesError" class="bg-rose-500/10 border border-rose-500/20 rounded-3xl p-12 text-center max-w-2xl mx-auto">
      <div class="w-16 h-16 bg-rose-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <svg class="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
      </div>
      <h2 class="text-2xl font-bold text-white mb-2">អូ! មានបញ្ហាអ្វីមួយកើតឡើង</h2>
      <p class="text-slate-400 mb-6">យើងមិនអាចទាញយកមាតិកាបានទេ។ សូមពិនិត្យមើលការកំណត់ API របស់អ្នក។</p>
    </div>

    <div v-else class="space-y-20">
      <!-- Movies Section -->
      <section class="space-y-8">
        <div class="flex items-end justify-between">
          <div>
            <h2 class="text-3xl font-black tracking-tight text-white uppercase italic">ភាពយន្តកំពុងពេញនិយម</h2>
            <p class="text-slate-500 mt-1">ស្វែងរកអ្វីដែលមនុស្សគ្រប់គ្នាកំពុងទស្សនាឥឡូវនេះ</p>
          </div>
          <NuxtLink to="/movies" class="text-sm font-bold text-rose-500 hover:text-rose-400 transition-colors flex items-center gap-1 group">
            ស្វែងរកទាំងអស់
            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </NuxtLink>
        </div>

        <!-- Movie Grid: 2-row horizontal scroll -->
        <div class="relative overflow-hidden group/scroll">
          <div class="flex overflow-x-auto overflow-y-hidden gap-x-6 pb-12 snap-x snap-mandatory scroll-smooth no-scrollbar">
            <div class="grid grid-rows-2 grid-flow-col gap-x-6 gap-y-10">
              <MovieCard 
                v-for="movie in movies" 
                :key="movie.id" 
                :movie="movie" 
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Series Section -->
      <section class="space-y-8">
        <div class="flex items-end justify-between">
          <div>
            <h2 class="text-3xl font-black tracking-tight text-white uppercase italic">រឿងភាគល្បីៗ</h2>
            <p class="text-slate-500 mt-1">រឿងភាគល្អៗដែលអ្នកមិនគួររំលង</p>
          </div>
          <NuxtLink to="/series" class="text-sm font-bold text-cyan-500 hover:text-cyan-400 transition-colors flex items-center gap-1 group">
            ស្វែងរកទាំងអស់
            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </NuxtLink>
        </div>

        <!-- Series Grid: 2-row horizontal scroll -->
        <div class="relative overflow-hidden group/scroll">
          <div class="flex overflow-x-auto overflow-y-hidden gap-x-6 pb-12 snap-x snap-mandatory scroll-smooth no-scrollbar">
            <div class="grid grid-rows-2 grid-flow-col gap-x-6 gap-y-10">
              <SeriesCard 
                v-for="item in series" 
                :key="item.id" 
                :series="item" 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>