<script setup lang="ts">
useHead({
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Battambang:wght@100;300;400;700&family=Bayon&family=Moul&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap' },
    { rel: 'icon', type: 'image/png', href: '/logo.png' }
  ],
      title: 'Cinemate - ភាពយន្តសេវី',
      meta: [
        { name: 'description', content: 'ដៃគូដ៏ល្អបំផុតរបស់អ្នកសម្រាប់បទពិសោធន៍ទស្សនាភាពយន្ត។' }
      ]
})

const loading = ref(false)
const nuxtApp = useNuxtApp()

nuxtApp.hook('page:start', () => {
  loading.value = true
})
nuxtApp.hook('page:finish', () => {
  // Add a tiny delay for a smoother cinematic feel
  setTimeout(() => {
    loading.value = false
  }, 200)
})
</script>

<template>
  <div>
    <LoadingOverlay :show="loading" />
    <NuxtLayout>     
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
