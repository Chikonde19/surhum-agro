<script setup>
useHead({
  title: 'Create account | SURHUM AGRO',
  meta: [
    {
      name: 'description',
      content: 'Create your SURHUM AGRO customer account.'
    }
  ]
})

const notice = ref('')
const isSubmitting = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const route = useRoute()
const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  remember: false
})

async function handleSignIn() {
  notice.value = ''
  if (form.password !== form.confirmPassword) {
    notice.value = 'The passwords do not match.'
    return
  }

  isSubmitting.value = true
  try {
    const result = await $fetch('/api/auth/register', {
      method: 'POST',
      body: {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
        remember: form.remember
      }
    })
    const requestedDestination = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') && !route.query.redirect.startsWith('//')
      ? route.query.redirect
      : ''
    const destination = result.user.role === 'admin' ? '/admin' : requestedDestination || '/dashboard/dash'
    await navigateTo(destination)
  } catch (error) {
    notice.value = error?.data?.statusMessage || 'Unable to create your account. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="min-h-screen bg-[#f4f5ef] text-[#1c3024] lg:grid lg:grid-cols-2">
    <section class="relative hidden min-h-screen overflow-hidden bg-[#173d2c] lg:block">
      <img
        class="absolute inset-0 h-full w-full object-cover opacity-60"
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85"
        alt="Sunlight over green agricultural fields"
      >
      <div class="absolute inset-0 bg-gradient-to-br from-[#10271b]/80 via-[#173d2c]/35 to-[#10271b]/80"></div>

      <div class="relative flex min-h-screen flex-col justify-between p-12 text-white xl:p-16">
        <NuxtLink to="/" class="inline-flex w-fit items-center gap-3" aria-label="SURHUM AGRO home">
          <SiteBrandMark class="grid size-11 place-items-center rounded-full border border-lime-200/70 font-serif text-2xl" />
          <span class="text-sm font-extrabold tracking-tight">SURHUM <span class="text-lime-300">AGRO</span><small class="mt-1 block text-[9px] font-medium tracking-[0.22em] text-white/70">FARMING THE FUTURE</small></span>
        </NuxtLink>

        <div class="max-w-xl pb-8">
          <p class="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-lime-200">Growing agriculture, creating opportunities</p>
          <h1 class="font-serif text-5xl leading-[1.08] tracking-tight xl:text-6xl">Good things grow with the <em class="text-lime-200">right support.</em></h1>
          <p class="mt-6 max-w-md text-sm leading-7 text-white/80">Your local partner for agricultural products and practical support in Lusaka and across Zambia.</p>
        </div>

        <div class="flex items-center justify-between border-t border-white/20 pt-5 text-xs text-white/70">
          <span>Rooted in Lusaka, Zambia</span>
          <NuxtLink to="/" class="transition hover:text-lime-200">Visit our website <span aria-hidden="true">↗</span></NuxtLink>
        </div>
      </div>
    </section>

    <section class="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-12 xl:px-20">
      <header class="flex items-center justify-between lg:justify-end">
        <NuxtLink to="/" class="inline-flex items-center gap-2 text-sm font-extrabold tracking-tight text-[#173d2c] lg:hidden">
          <SiteBrandMark class="grid size-9 place-items-center rounded-full border border-[#83a94b] font-serif text-lg" />
          <span>SURHUM <span class="text-[#83a94b]">AGRO</span></span>
        </NuxtLink>
        <NuxtLink to="/" class="text-sm font-medium text-[#637064] transition hover:text-[#173d2c]">
          <span aria-hidden="true">←</span> <span class="hidden sm:inline">Back to website</span><span class="sm:hidden">Home</span>
        </NuxtLink>
      </header>

      <div class="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
        <div class="mb-7">
          <p class="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#779647]">Create your account</p>
          <h2 class="font-serif text-4xl tracking-tight text-[#173d2c] sm:text-5xl">Let’s grow<br><em class="font-normal text-[#779647]">together.</em></h2>
          <p class="mt-4 text-sm leading-6 text-[#72796d]">Create an account to manage your profile and connect with our team.</p>
        </div>

        <form class="space-y-4" @submit.prevent="handleSignIn">
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
                <label for="first-name" class="mb-2 block text-sm font-semibold text-[#2d3b30]">First Name</label>
                <input
                  id="first-name"
                  v-model.trim="form.firstName"
                  name="firstName"
                  type="text"
                  autocomplete="given-name"
                  placeholder="John"
                  required
                  class="w-full rounded-lg border border-[#d8ded2] bg-white px-4 py-3.5 text-sm text-[#1c3024] outline-none transition placeholder:text-[#a4aa9e] focus:border-[#779647] focus:ring-4 focus:ring-[#83a94b]/15"
                >
            </div>
            <div>
                <label for="last-name" class="mb-2 block text-sm font-semibold text-[#2d3b30]">Last Name</label>
                <input
                  id="last-name"
                  v-model.trim="form.lastName"
                  name="lastName"
                  type="text"
                  autocomplete="family-name"
                  placeholder="Doe"
                  required
                  class="w-full rounded-lg border border-[#d8ded2] bg-white px-4 py-3.5 text-sm text-[#1c3024] outline-none transition placeholder:text-[#a4aa9e] focus:border-[#779647] focus:ring-4 focus:ring-[#83a94b]/15"
                >
            </div>
          </div>

          <div>
            <label for="register-email" class="mb-2 block text-sm font-semibold text-[#2d3b30]">Email address</label>
            <input
              id="register-email"
              v-model.trim="form.email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              required
              class="w-full rounded-lg border border-[#d8ded2] bg-white px-4 py-3.5 text-sm text-[#1c3024] outline-none transition placeholder:text-[#a4aa9e] focus:border-[#779647] focus:ring-4 focus:ring-[#83a94b]/15"
            >
          </div>

          <div>
            <div class="mb-2 flex items-center justify-between gap-3">
              <label for="register-password" class="block text-sm font-semibold text-[#2d3b30]">Password</label>
            </div>
            <div class="relative">
              <input
                id="register-password"
                v-model="form.password"
                name="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="Enter your password"
                required
                minlength="10"
                maxlength="128"
                class="w-full rounded-lg border border-[#d8ded2] bg-white px-4 py-3.5 pr-12 text-sm text-[#1c3024] outline-none transition placeholder:text-[#a4aa9e] focus:border-[#779647] focus:ring-4 focus:ring-[#83a94b]/15"
              >
              <button type="button" class="absolute inset-y-0 right-0 z-10 flex items-center px-4 text-[#637064] hover:text-[#173d2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#83a94b]" :aria-label="showPassword ? 'Hide password' : 'Show password'" :aria-pressed="showPassword" @click.prevent.stop="showPassword = !showPassword">
                <svg v-if="showPassword" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="pointer-events-none size-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.3 4.4 9 7-.2.8-.8 2-1.9 3.1M6.2 6.2C4 7.6 2.5 10 2 12c.7 2.6 4 7 10 7 1.1 0 2.1-.2 3-.5" /></svg>
                <svg v-else aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="pointer-events-none size-5"><path stroke-linecap="round" stroke-linejoin="round" d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
              </button>
            </div>
          </div>
          <div>
            <label for="confirm-password" class="mb-2 block text-sm font-semibold text-[#2d3b30]">Confirm Password</label>
            <div class="relative">
              <input
                id="confirm-password"
                v-model="form.confirmPassword"
                name="confirm-password"
                :type="showConfirmPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="Re-enter your password"
                required
                minlength="10"
                maxlength="128"
                class="w-full rounded-lg border border-[#d8ded2] bg-white px-4 py-3.5 pr-12 text-sm text-[#1c3024] outline-none transition placeholder:text-[#a4aa9e] focus:border-[#779647] focus:ring-4 focus:ring-[#83a94b]/15"
              >
              <button type="button" class="absolute inset-y-0 right-0 z-10 flex items-center px-4 text-[#637064] hover:text-[#173d2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#83a94b]" :aria-label="showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'" :aria-pressed="showConfirmPassword" @click.prevent.stop="showConfirmPassword = !showConfirmPassword">
                <svg v-if="showConfirmPassword" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="pointer-events-none size-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.3 4.4 9 7-.2.8-.8 2-1.9 3.1M6.2 6.2C4 7.6 2.5 10 2 12c.7 2.6 4 7 10 7 1.1 0 2.1-.2 3-.5" /></svg>
                <svg v-else aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="pointer-events-none size-5"><path stroke-linecap="round" stroke-linejoin="round" d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
              </button>
            </div>
          </div>

          <label class="flex cursor-pointer items-center gap-2.5 text-sm text-[#637064]">
            <input v-model="form.remember" type="checkbox" name="remember" class="size-4 rounded border-[#cbd3c3] accent-[#47733b] focus:ring-[#83a94b]">
            Keep me signed in
          </label>

          <button type="submit" :disabled="isSubmitting" class="flex w-full items-center justify-center gap-3 rounded-lg bg-[#173d2c] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#245638] focus:outline-none focus:ring-4 focus:ring-[#83a94b]/25 disabled:cursor-wait disabled:opacity-70">
            {{ isSubmitting ? 'Creating account…' : 'Create account' }} <span aria-hidden="true">→</span>
          </button>

          <p v-if="notice" role="status" class="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">{{ notice }}</p>
        </form>

          <p class="mt-6 text-center text-xs text-[#81887c]">Forgot your password? <NuxtLink to="/forgot-password" class="font-bold text-[#66843c] hover:underline">Reset it</NuxtLink></p>
        <p class="mt-3 text-center text-xs text-[#81887c]">Already have an account? <NuxtLink to="/login" class="font-bold text-[#66843c] hover:underline">Log in</NuxtLink></p>

        <p class="mt-6 text-center text-xs leading-5 text-[#81887c]">By creating an account, you agree to our <a href="mailto:humblemk40@gmail.com?subject=Terms%20and%20conditions" class="font-semibold text-[#66843c] hover:underline">Terms</a> and <a href="mailto:humblemk40@gmail.com?subject=Privacy%20policy" class="font-semibold text-[#66843c] hover:underline">Privacy Policy</a>.</p>
      </div>

      <footer class="text-center text-xs text-[#8c9387]">© {{ new Date().getFullYear() }} SURHUM AGRO · Lusaka, Zambia</footer>
    </section>
  </main>
</template>
