<script setup lang="ts">
import type { TmdbResponse } from '~/types/tmdb'

const route = useRoute()
const router = useRouter()
const page = computed(() => Number(route.query.page) || 1)

const { data: moviesResponse, pending, error } = await useFetch<TmdbResponse>(() => `/api/movies/discover?page=${page.value}`, {
    watch: [page]
})

const handlePageChange = (newPage: number) => {
    router.push({ query: { ...route.query, page: newPage } })
    window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="min-h-screen pb-20">
    <!-- Header -->
    <header class="mb-12 space-y-4">
      <div class="flex items-center gap-3">
        <div class="w-2 h-8 bg-rose-500 rounded-full"></div>
        <h1 class="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic">ភាពយន្ត</h1>
      </div>
      <p class="text-slate-400 max-w-2xl text-lg font-medium">
        ស្វែងរកភាពយន្តចុងក្រោយបង្អស់ ភាពយន្តបុរាណ និងអ្វីៗជាច្រើនទៀត។
      </p>
    </header>

    <!-- Loading State -->
    <div v-if="pending && !moviesResponse" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      <div v-for="i in 20" :key="i" class="aspect-[2/3] bg-slate-900 animate-pulse rounded-2xl border border-slate-800"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="py-20 text-center">
      <p class="text-rose-400 font-bold">ការទាញយកភាពយន្តបានបរាជ័យ។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។</p>
    </div>

    <!-- Content Grid -->
    <div v-else-if="moviesResponse" class="space-y-16">
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
        <MovieCard 
          v-for="movie in moviesResponse.results" 
          :key="movie.id" 
          :movie="movie" 
          class="!w-full"
        />
      </div>

      <!-- Pagination -->
      <Pagination 
        :current-page="page" 
        :total-pages="moviesResponse.total_pages" 
        accent-color="rose"
        @change="handlePageChange"
      />
    </div>
  </div>
</template>
