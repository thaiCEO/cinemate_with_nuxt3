<script setup lang="ts">
const isMenuOpen = ref(false)
const searchQuery = ref('')
const user = useSupabaseUser()
const supabase = useSupabaseClient()

const navLinks = [
  { name: 'ភាពយន្ត', href: '/movies' },
  { name: 'រឿងភាគ', href: '/series' },
  { name: 'កំពុងពេញនិយម', href: '/trending' },
  { name: 'រឿងរបស់ខ្ញុំ', href: '/my-list' },
]

const handleLogout = async () => {
  await supabase.auth.signOut()
  navigateTo('/login')
}
</script>

<template>
  <div class="min-h-screen bg-[#0F172A] text-slate-200 font-sans selection:bg-rose-500/30 selection:text-rose-200">
    <!-- Search Modal Overlay -->
    <SearchModal v-model="searchQuery" />

    <!-- Navigation -->
    <nav class="sticky top-0 z-50 bg-[#0F172A]/80 backdrop-blur-xl border-b border-slate-800/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center gap-2">
            <div class="w-10 h-10 bg-gradient-to-tr from-rose-600 to-rose-400 rounded-xl flex items-center justify-center shadow-lg shadow-rose-500/20">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
              </svg>
            </div>
            <NuxtLink to="/" class="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              ភាពយន្តសេវី
            </NuxtLink>
          </div>

          <!-- Desktop Links -->
          <div class="hidden md:flex items-center space-x-8">
            <NuxtLink 
              v-for="link in navLinks" 
              :key="link.name" 
              :to="link.href"
              class="text-sm font-medium text-slate-400 hover:text-white transition-all duration-300 relative group"
            >
              {{ link.name }}
              <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-500 transition-all duration-300 group-hover:w-full"></span>
            </NuxtLink>
          </div>

          <!-- Actions -->
          <div class="hidden md:flex items-center gap-6">
            <div class="relative group">
              <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-4 w-4 text-slate-500 group-focus-within:text-rose-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input 
                v-model="searchQuery"
                type="search" 
                placeholder="ស្វែងរកភាពយន្ត..."
                class="block w-64 pl-10 pr-3 py-2 border border-slate-800 rounded-full bg-slate-900/50 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/50 transition-all duration-300"
              />
            </div>
            
            <!-- Auth Actions -->
            <div v-if="user" class="flex items-center gap-4">
              <button 
                @click="handleLogout"
                class="text-sm font-bold text-slate-400 hover:text-rose-500 transition-colors uppercase tracking-widest"
              >
                ចាកចេញ
              </button>
              <div class="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 overflow-hidden border-2 border-transparent hover:border-rose-500/50 relative group">
                <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`" alt="User" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>
            
            <div v-else class="flex items-center gap-4">
              <NuxtLink 
                to="/login" 
                class="text-sm font-bold text-slate-400 hover:text-white transition-colors"
              >
                ចូលគណនី
              </NuxtLink>
              <NuxtLink 
                to="/register" 
                class="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-rose-600/20"
              >
                ចុះឈ្មោះ
              </NuxtLink>
            </div>
          </div>

          <!-- Mobile Menu Button -->
          <div class="md:hidden">
            <button 
              @click="isMenuOpen = !isMenuOpen"
              class="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <div v-if="isMenuOpen" class="md:hidden bg-[#0F172A] border-b border-slate-800 px-4 pt-2 pb-6 shadow-2xl">
          <div class="space-y-1 mb-6">
            <NuxtLink 
              v-for="link in navLinks" 
              :key="link.name" 
              :to="link.href"
              class="block px-3 py-4 text-base font-bold text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 rounded-2xl transition-all"
              @click="isMenuOpen = false"
            >
              {{ link.name }}
            </NuxtLink>
          </div>

          <!-- Mobile Auth -->
          <div class="px-3 pb-6 border-b border-slate-800/50 mb-6">
            <div v-if="user" class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <img :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`" class="w-10 h-10 rounded-xl bg-slate-800" />
                <div class="text-left">
                  <p class="text-sm font-bold text-white truncate max-w-[150px]">{{ user.email }}</p>
                  <p class="text-[10px] text-slate-500 uppercase font-black tracking-widest">Logged In</p>
                </div>
              </div>
              <button 
                @click="handleLogout(); isMenuOpen = false"
                class="px-4 py-2 bg-rose-500/10 text-rose-500 text-xs font-bold rounded-lg uppercase tracking-widest"
              >
                ចាកចេញ
              </button>
            </div>
            <div v-else class="grid grid-cols-2 gap-4">
              <NuxtLink 
                to="/login" 
                class="flex items-center justify-center py-3 bg-slate-800 text-white rounded-xl font-bold text-sm"
                @click="isMenuOpen = false"
              >
                ចូលគណនី
              </NuxtLink>
              <NuxtLink 
                to="/register" 
                class="flex items-center justify-center py-3 bg-rose-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-rose-600/20"
                @click="isMenuOpen = false"
              >
                ចុះឈ្មោះ
              </NuxtLink>
            </div>
          </div>
          <div class="relative px-3">
            <span class="absolute inset-y-0 left-6 flex items-center">
              <svg class="h-5 w-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="ស្វែងរកភាពយន្ត..."
              class="block w-full pl-12 pr-4 py-3 border border-slate-800 rounded-2xl bg-slate-900 text-base placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all font-medium"
            />
          </div>
        </div>
      </Transition>
    </nav>

    <!-- Main Content -->
    <main class="relative">
      <!-- Background Ambient Glow -->
      <div class="pointer-events-none fixed inset-0 overflow-hidden">
        <div class="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-rose-500/10 blur-[120px] rounded-full"></div>
        <div class="absolute top-[20%] -right-[10%] w-[30%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <slot />
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-black/20 backdrop-blur-sm border-t border-slate-800/50 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <div class="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div class="flex items-center gap-2 mb-4 justify-center sm:justify-start">
               <div class="w-8 h-8 bg-gradient-to-tr from-rose-600 to-rose-400 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
              </div>
              <span class="text-xl font-bold tracking-tighter text-white">ភាពយន្តសេវី</span>
            </div>
            <p class="text-slate-500 text-sm max-w-xs">
              ដៃគូដ៏ល្អបំផុតរបស់អ្នកសម្រាប់បទពិសោធន៍ទស្សនាភាពយន្ត។ ស្វែងរក តាមដាន និងរីករាយ។
            </p>
          </div>
          <div class="flex space-x-6">
            <a href="#" class="text-slate-500 hover:text-rose-400 transition-colors">
              <span class="sr-only">Facebook</span>
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" class="text-slate-500 hover:text-rose-400 transition-colors">
               <span class="sr-only">Twitter</span>
               <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
            </a>
            <a href="#" class="text-slate-500 hover:text-rose-400 transition-colors">
               <span class="sr-only">Instagram</span>
               <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
          </div>
        </div>
        <div class="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p class="text-slate-600 text-xs">
            &copy; 2025 ភាពយន្តសេវី. បង្កើតឡើងដោយ <span class="text-rose-500">♥</span> Leeminthay.
          </p>
          <div class="flex gap-6 text-xs text-slate-500">
            <a href="#" class="hover:text-white transition-colors">គោលការណ៍ឯកជនភាព</a>
            <a href="#" class="hover:text-white transition-colors">លក្ខខណ្ឌប្រើប្រាស់</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
/* Font Utility Classes */
.font-bayon { font-family: 'Bayon', cursive; }
.font-moul { font-family: 'Moul', serif; }
.font-battambang { font-family: 'Battambang', system-ui; }

html {
  font-family: 'Battambang', 'Inter', 'Roboto', sans-serif;
  scroll-behavior: smooth;
}

.battambang-regular {
  font-family: "Battambang", system-ui;
  font-weight: 400;
  font-style: normal;
}

::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #0F172A;
}

::-webkit-scrollbar-thumb {
  background: #1E293B;
  border-radius: 10px;
  border: 3px solid #0F172A;
}

::-webkit-scrollbar-thumb:hover {
  background: #334155;
}
</style>
