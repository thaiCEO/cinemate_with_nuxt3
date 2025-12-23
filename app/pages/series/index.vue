<script setup lang="ts">
import type { TmdbSeriesResponse } from '~/types/tmdb'

const route = useRoute()
const router = useRouter()
const page = computed(() => Number(route.query.page) || 1)

const { data: seriesResponse, pending, error } = await useFetch<TmdbSeriesResponse>(() => `/api/series/discover?page=${page.value}`, {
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
        <div class="w-2 h-8 bg-cyan-500 rounded-full"></div>
        <h1 class="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic">រឿងភាគ</h1>
      </div>
      <p class="text-slate-400 max-w-2xl text-lg font-medium">
        រឿងភាគល្អៗ រឿងភាគដែលទទួលបានការកោតសរសើរ និងអ្វីដែលល្អបំផុតនៃទូរទស្សន៍។
      </p>
    </header>

    <!-- Loading State -->
    <div v-if="pending && !seriesResponse" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      <div v-for="i in 20" :key="i" class="aspect-[2/3] bg-slate-900 animate-pulse rounded-2xl border border-slate-800"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="py-20 text-center">
      <p class="text-cyan-400 font-bold">ការទាញយកមាតិការឿងភាគបានបរាជ័យ។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។</p>
    </div>

    <!-- Content Grid -->
    <div v-else-if="seriesResponse" class="space-y-16">
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
        <SeriesCard 
          v-for="series in seriesResponse.results" 
          :key="series.id" 
          :series="series" 
          class="!w-full"
        />
      </div>

      <!-- Pagination -->
      <Pagination 
        :current-page="page" 
        :total-pages="seriesResponse.total_pages" 
        accent-color="cyan"
        @change="handlePageChange"
      />
    </div>
  </div>
</template>
