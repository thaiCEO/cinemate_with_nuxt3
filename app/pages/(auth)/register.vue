<script setup lang="ts">
const supabase = useSupabaseClient()
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const errorMsg = ref('')
const successMsg = ref('')

const translateError = (message: string) => {
  if (message.includes('User already registered')) return 'អ៊ីមែលនេះមានគណនីរួចហើយ'
  if (message.includes('Password should be at least 6 characters')) return 'លេខសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ ៦ តួអក្សរ'
  if (message.includes('Invalid format for email')) return 'ទម្រង់អ៊ីមែលមិនត្រឹមត្រូវ'
  if (message.includes('Too many requests')) return 'មានការសុំច្រើនពេក។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។'
  return 'មានបញ្ហាអ្វីមួយកើតឡើង។ សូមព្យាយាមម្តងទៀត។'
}

const handleRegister = async () => {
  if (password.value !== confirmPassword.value) {
    errorMsg.value = "លេខសម្ងាត់មិនត្រឹមត្រូវ"
    return
  }

  try {
    loading.value = true
    errorMsg.value = ''
    successMsg.value = ''
    
    const { error } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
    })
    
    if (error) throw error
    
    successMsg.value = "ការចុះឈ្មោះទទួលបានជោគជ័យ! សូមពិនិត្យមើលអ៊ីមែលរបស់អ្នកដើម្បីបញ្ជាក់។"
    
    // Clear form
    email.value = ''
    password.value = ''
    confirmPassword.value = ''
  } catch (error: any) {
    errorMsg.value = translateError(error.message)
  } finally {
    loading.value = false
  }
}

useHead({
  title: 'ចុះឈ្មោះ - ភាពយន្តសេវី',
})
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Card -->
      <div class="bg-slate-900/40 backdrop-blur-2xl border border-slate-800 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group">
        <!-- Ambient Background Glow -->
        <div class="absolute -top-24 -right-24 w-48 h-48 bg-rose-500/10 blur-[80px] rounded-full group-hover:bg-rose-500/20 transition-colors duration-700"></div>
        <div class="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/10 blur-[80px] rounded-full group-hover:bg-blue-500/20 transition-colors duration-700"></div>

        <div class="relative z-10 space-y-8">
          <!-- Header -->
          <div class="text-center space-y-2">
            <div class="w-16 h-16 bg-gradient-to-tr from-rose-600 to-rose-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-rose-500/20">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h1 class="text-3xl font-black text-white tracking-tight uppercase italic">ចុះឈ្មោះ</h1>
            <p class="text-slate-400 font-medium">បង្កើតគណនីថ្មីរបស់អ្នក</p>
          </div>

          <!-- Messages -->
          <TransitionGroup
            vertical
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="opacity-0 -translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
          >
            <div v-if="errorMsg" key="error" class="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3">
              <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {{ errorMsg }}
            </div>
            <div v-if="successMsg" key="success" class="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3">
              <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
              {{ successMsg }}
            </div>
          </TransitionGroup>

          <!-- Form -->
          <form @submit.prevent="handleRegister" class="space-y-6">
            <div class="space-y-2">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">អ៊ីមែល</label>
              <input 
                v-model="email"
                type="email" 
                required
                placeholder="ឈ្មោះអ្នកប្រើ@អ៊ីមែល.com"
                class="w-full px-6 py-4 bg-slate-950/50 border border-slate-800 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/50 transition-all font-medium"
              />
            </div>

            <div class="space-y-2">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">លេខសម្ងាត់</label>
              <input 
                v-model="password"
                type="password" 
                required
                placeholder="••••••••"
                class="w-full px-6 py-4 bg-slate-950/50 border border-slate-800 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/50 transition-all font-medium"
              />
            </div>

            <div class="space-y-2">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">បញ្ជាក់លេខសម្ងាត់</label>
              <input 
                v-model="confirmPassword"
                type="password" 
                required
                placeholder="••••••••"
                class="w-full px-6 py-4 bg-slate-950/50 border border-slate-800 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500/50 transition-all font-medium"
              />
            </div>

            <button 
              type="submit" 
              :disabled="loading"
              class="w-full py-4 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-2xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-rose-900/20 flex items-center justify-center gap-2 group"
            >
              <span v-if="loading" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              <span v-else>ចុះឈ្មោះ</span>
              <svg v-if="!loading" class="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </button>
          </form>

          <!-- Footer -->
          <div class="text-center pt-4">
            <p class="text-slate-500 text-sm">
              មានគណនីរួចហើយ? 
              <NuxtLink to="/login" class="text-rose-500 font-bold hover:text-rose-400 transition-colors ml-1">ចូលគណនី</NuxtLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
