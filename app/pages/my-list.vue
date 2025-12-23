<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})
const { favorites } = useFavorites()
</script>

<template>
  <div class="min-h-screen pb-20">
    <!-- Header -->
    <header class="mb-12 space-y-4">
      <div class="flex items-center gap-3">
        <div class="w-2 h-8 bg-indigo-500 rounded-full"></div>
        <h1 class="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic">រឿងរបស់ខ្ញុំ</h1>
      </div>
      <p class="text-slate-400 max-w-2xl text-lg font-medium">
        ការប្រមូលផ្ទាល់ខ្លួនរបស់អ្នក។ ត្រឡប់មកមើលសំណព្វរបស់អ្នកម្តងទៀត និងរក្សាទុកចំណងជើងដើម្បីមើលនៅពេលក្រោយ។
      </p>
    </header>

    <!-- Empty State -->
    <div v-if="favorites.length === 0" class="py-32 text-center space-y-8 bg-slate-900/20 backdrop-blur-xl border border-slate-800 rounded-[3rem]">
      <div class="w-24 h-24 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto text-indigo-500">
        <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
      </div>
      <div class="space-y-2">
        <h2 class="text-2xl font-bold text-white tracking-tight">បណ្ណាល័យរបស់អ្នកបច្ចុប្បន្ននៅទំនេរ</h2>
        <p class="text-slate-500">ចាប់ផ្តើមបន្ថែមភាពយន្ត និងរឿងភាគទៅក្នុងបញ្ជីរបស់អ្នកដើម្បីបង្កើតការប្រមូលរបស់អ្នក។</p>
      </div>
      <NuxtLink to="/" class="inline-block px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20">
        ចាប់ផ្តើមស្វែងរក
      </NuxtLink>
    </div>

    <!-- Favorites Grid -->
    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
      <template v-for="item in favorites" :key="item.id">
        <MovieCard v-if="item.media_type === 'movie'" :movie="(item as any)" class="!w-full" />
        <SeriesCard v-else-if="item.media_type === 'tv'" :series="(item as any)" class="!w-full" />
      </template>
    </div>
  </div>
</template>
