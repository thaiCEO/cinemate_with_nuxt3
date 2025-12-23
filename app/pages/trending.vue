<script setup lang="ts">
import type { TmdbTrendingResponse } from '~/types/tmdb'

const route = useRoute()
const router = useRouter()
const page = computed(() => Number(route.query.page) || 1)

const { data: trendingResponse, pending, error } = await useFetch<TmdbTrendingResponse>(() => `/api/trending?page=${page.value}`, {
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
        <div class="w-2 h-8 bg-amber-500 rounded-full"></div>
        <h1 class="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic">កំពុងពេញនិយមឥឡូវនេះ</h1>
      </div>
      <p class="text-slate-400 max-w-2xl text-lg font-medium">
        អ្វីៗដែលកំពុងពេញនិយមឥឡូវនេះ។ ភាពយន្ត និងកម្មវិធីដែលពេញនិយមបំផុតនៅទូទាំងពិភពលោក។
      </p>
    </header>

    <!-- Loading State -->
    <div v-if="pending && !trendingResponse" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      <div v-for="i in 20" :key="i" class="aspect-[2/3] bg-slate-900 animate-pulse rounded-2xl border border-slate-800"></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="py-20 text-center">
      <p class="text-amber-400 font-bold">ការទាញយកមាតិកាដែលកំពុងពេញនិយមបានបរាជ័យ។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។</p>
    </div>

    <!-- Content Grid -->
    <div v-else-if="trendingResponse" class="space-y-16">
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
        <template v-for="item in trendingResponse.results" :key="item.id">
            <MovieCard v-if="item.media_type === 'movie'" :movie="(item as any)" class="!w-full" />
            <SeriesCard v-else-if="item.media_type === 'tv'" :series="(item as any)" class="!w-full" />
            <!-- Fallback if media_type is missing but it looks like a movie -->
            <MovieCard v-else :movie="(item as any)" class="!w-full" />
        </template>
      </div>

      <!-- Pagination -->
      <Pagination 
        :current-page="page" 
        :total-pages="trendingResponse.total_pages" 
        accent-color="amber"
        @change="handlePageChange"
      />
    </div>
  </div>
</template>
