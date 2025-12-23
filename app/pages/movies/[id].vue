<script setup lang="ts">
import type { MovieDetails } from '~/types/tmdb'

const route = useRoute()
const movieId = route.params.id

const { isFavorite, toggleFavorite } = useFavorites()

const { data: movie, pending, error } = await useFetch<MovieDetails>(`/api/movies/${movieId}`)

const trailer = computed(() => {
  return movie.value?.videos?.results.find(v => v.type === 'Trailer' && v.site === 'YouTube') || 
         movie.value?.videos?.results[0]
})

const heroBgStyle = computed(() => {
  if (!movie.value?.backdrop_path) return {}
  return {
    backgroundImage: `linear-gradient(to top, #0F172A 10%, transparent 90%), url(https://image.tmdb.org/t/p/original${movie.value.backdrop_path})`
  }
})

const formatRuntime = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h}h ${m}m`
}

const formatCurrency = (amount: number) => {
  if (!amount) return 'N/A'
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(amount)
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-200 pb-20">
    <!-- Loading State -->
    <div v-if="pending" class="h-screen flex flex-col items-center justify-center gap-4">
      <div class="w-16 h-16 border-4 border-rose-500/20 border-t-rose-500 rounded-full animate-spin"></div>
      <p class="text-slate-500 font-bold animate-pulse">កំពុងរៀបចំបទពិសោធន៍របស់អ្នក...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="h-screen flex items-center justify-center px-4">
      <div class="text-center space-y-6 max-w-md">
        <div class="w-20 h-20 bg-rose-500/20 rounded-3xl flex items-center justify-center mx-auto">
          <svg class="w-10 h-10 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
        </div>
        <h1 class="text-3xl font-black text-white">មានបញ្ហាអ្វីមួយកើតឡើង</h1>
        <p class="text-slate-400">យើងមិនអាចទាញយកព័ត៌មានលម្អិតនៃភាពយន្តបានទេ។ វាអាចមកពីបញ្ហាការតភ្ជាប់បណ្តោះអាសន្ន។</p>
        <NuxtLink to="/" class="inline-block px-8 py-4 bg-rose-600 hover:bg-rose-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-rose-600/20">
          ត្រឡប់ទៅទំព័រដើម
        </NuxtLink>
      </div>
    </div>

    <div v-else-if="movie" class="animate-in fade-in duration-1000">
      <!-- Hero/Backdrop -->
      <section 
        class="relative h-[60vh] md:h-[80vh] flex items-end px-4 sm:px-6 lg:px-8 pb-12 sm:pb-20 bg-cover bg-center"
        :style="heroBgStyle"
      >
        <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-12 items-end">
          <div class="lg:col-start-2 lg:col-span-2 space-y-6">
            <div class="flex flex-wrap gap-2">
              <span v-for="genre in movie.genres" :key="genre.id" class="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                {{ genre.name }}
              </span>
            </div>
            
            <h1 class="text-5xl md:text-8xl font-black tracking-tighter text-white drop-shadow-2xl leading-tight">
              {{ movie.title }}
            </h1>
            
            <p v-if="movie.tagline" class="text-xl md:text-2xl font-medium text-rose-400 italic">
              "{{ movie.tagline }}"
            </p>
 
            <div class="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-300">
              <button 
                @click="toggleFavorite(movie!, 'movie')"
                class="flex items-center gap-2 px-6 py-2.5 rounded-xl border transition-all active:scale-95"
                :class="isFavorite(movie!.id) ? 'bg-rose-500 border-rose-400 text-white' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'"
              >
                <svg class="w-5 h-5" :class="{ 'fill-current': isFavorite(movie!.id) }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {{ isFavorite(movie!.id) ? 'ក្នុងបញ្ជីរបស់អ្នក' : 'បន្ថែមទៅបញ្ជី' }}
              </button>

              <div class="flex items-center gap-1.5 bg-slate-900/60 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-800">
                <svg class="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <span class="text-white">{{ movie.vote_average.toFixed(1) }}</span>
                <span class="text-slate-500">({{ movie.vote_count.toLocaleString() }} ការបោះឆ្នោត)</span>
              </div>
              <span class="bg-indigo-500/20 text-indigo-400 px-3 py-1.5 rounded-xl border border-indigo-500/30 uppercase tracking-widest text-[10px]">
                {{ movie.status }}
              </span>
              <span>{{ formatRuntime(movie.runtime) }}</span>
              <span>{{ new Date(movie.release_date).getFullYear() }}</span>
            </div>
          </div>
        </div>
      </section>
 
      <!-- Content Area -->
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <!-- Left: Poster + Actions (Optional for desktop sidebar) -->
        <div class="hidden lg:block space-y-8">
          <div class="aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-800 group relative">
            <img :src="`https://image.tmdb.org/t/p/w500${movie.poster_path}`" :alt="movie.title" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          
          <div class="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 border border-slate-800 space-y-6">
            <div class="space-y-4">
              <h3 class="text-xs font-bold text-slate-500 uppercase tracking-widest">ហិរញ្ញវត្ថុ</h3>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <p class="text-[10px] text-slate-500 uppercase">ថវិកា</p>
                  <p class="font-bold text-white">{{ formatCurrency(movie.budget) }}</p>
                </div>
                <div>
                  <p class="text-[10px] text-slate-500 uppercase">ចំណូល</p>
                  <p class="font-bold text-emerald-400">{{ formatCurrency(movie.revenue) }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
 
        <!-- Center/Right: Player + Details -->
        <div class="lg:col-span-2 space-y-12">
          <!-- Player Section -->
          <section class="space-y-6 mt-8 lg:mt-0">
            <div class="flex items-center gap-3">
              <div class="w-1.5 h-6 bg-rose-500 rounded-full mt-7"></div>
              <h2 class="text-2xl font-black text-white uppercase tracking-tighter italic mt-7">ទស្សនាឈុតខ្លី</h2>
            </div>
            
            <div v-if="trailer" class="aspect-video bg-slate-900 rounded-[2rem] overflow-hidden border border-slate-800 shadow-2xl relative group">
              <iframe 
                v-if="trailer.site === 'YouTube'"
                class="w-full h-full" 
                :src="`https://www.youtube.com/embed/${trailer.key}?autoplay=0&rel=0`"
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen
              ></iframe>
              <div v-else class="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                <div class="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center">
                  <svg class="w-8 h-8 text-slate-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>
                </div>
                <p class="text-slate-400 font-medium">ការមើលវីដេអូជាមុនបច្ចុប្បន្នមិនអាចប្រើបានទេ</p>
              </div>
            </div>
          </section>

          <!-- Overview Section -->
          <section class="space-y-6">
            <div class="flex items-center gap-3">
              <div class="w-1.5 h-6 bg-rose-500 rounded-full"></div>
              <h2 class="text-2xl font-black text-white uppercase tracking-tighter italic">សាច់រឿង</h2>
            </div>
            <p class="text-lg md:text-xl text-slate-400 leading-relaxed font-light">
              {{ movie.overview }}
            </p>
          </section>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.animate-in {
  animation-duration: 0.8s;
  animation-fill-mode: both;
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation-name: fade-in;
}
</style>
