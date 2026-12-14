<script setup>
useHead({
  title: 'Login | SURHUM AGRO',
  meta: [
    {
      name: 'description',
      content: 'Log in to your SURHUM AGRO account.'
    }
  ]
})

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const remember = ref(false)
const notice = ref('')
const isSubmitting = ref(false)
const route = useRoute()

async function handleLogin() {
  notice.value = ''
  isSubmitting.value = true

  try {
    const result = await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value, remember: remember.value }
    });
    const requestedDestination = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') && !route.query.redirect.startsWith('//')
      ? route.query.redirect
      : ''
    const destination = result.user.role === 'admin'
      ? '/admin'
      : requestedDestination || '/dashboard/dash'
    // Replace the login page so the phone/browser Back button returns to the
    // page before login instead of reopening a stale login screen.
    await navigateTo(destination, { replace: true })
  } catch (error) {
    notice.value = error?.data?.statusMessage || 'Unable to log in. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#edf1e8] px-4 py-10 text-[#1c3024] sm:px-6">
    <div aria-hidden="true" class="pointer-events-none absolute -left-28 -top-28 size-80 rounded-full bg-[#dce8ca]"></div>
    <div aria-hidden="true" class="pointer-events-none absolute -bottom-36 -right-20 size-96 rounded-full bg-[#d7e3c4]"></div>
    <div aria-hidden="true" class="pointer-events-none absolute right-[13%] top-[12%] hidden size-20 rounded-full border border-[#c6d5b3] lg:block"></div>

    <div class="relative grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-[0_24px_80px_rgba(27,55,34,0.12)] lg:min-h-[610px] lg:grid-cols-[0.9fr_1.1fr]">
      <aside class="relative hidden overflow-hidden bg-[#173d2c] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-12">
        <div class="absolute inset-0 opacity-25" style="background-image: radial-gradient(#c5df73 1px, transparent 1px); background-size: 22px 22px;"></div>
        <div class="absolute -bottom-20 -left-16 size-80 rounded-full border border-lime-200/20"></div>
        <div class="absolute -bottom-10 -left-6 size-60 rounded-full border border-lime-200/20"></div>

        <NuxtLink to="/" class="relative inline-flex w-fit items-center gap-3" aria-label="SURHUM AGRO home">
          <SiteBrandMark class="grid size-11 place-items-center rounded-full border border-lime-200/70 font-serif text-2xl" />
          <span class="text-sm font-extrabold tracking-tight">SURHUM <span class="text-lime-300">AGRO</span><small class="mt-1 block text-[9px] font-medium tracking-[0.22em] text-white/70">FARMING THE FUTURE</small></span>
        </NuxtLink>

        <div class="relative max-w-sm pb-5">
          <div class="mb-6 grid size-12 place-items-center rounded-xl bg-lime-200/10 text-2xl text-lime-200" aria-hidden="true">✳</div>
          <p class="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-lime-200">Your farm. Your future.</p>
          <h1 class="font-serif text-4xl leading-tight tracking-tight xl:text-5xl">A stronger season starts with <em class="font-normal text-lime-200">good support.</em></h1>
          <p class="mt-5 max-w-xs text-sm leading-6 text-white/70">Connect with SURHUM AGRO for agricultural products and support in Zambia.</p>
        </div>

        <p class="relative text-xs text-white/60">Lusaka, Zambia <span class="px-2 text-lime-300">•</span> Growing together</p>
      </aside>

      <section class="flex flex-col px-6 py-7 sm:px-10 sm:py-9 lg:px-14 xl:px-20">
        <header class="flex items-center justify-between">
          <NuxtLink to="/" class="inline-flex items-center gap-2 text-sm font-extrabold tracking-tight text-[#173d2c] lg:hidden">
            <SiteBrandMark class="grid size-9 place-items-center rounded-full border border-[#83a94b] font-serif text-lg" />
            <span>SURHUM <span class="text-[#83a94b]">AGRO</span></span>
          </NuxtLink>
          <span class="hidden text-xs font-medium text-[#98a091] lg:block">CUSTOMER PORTAL</span>
          <NuxtLink to="/" class="ml-auto text-xs font-semibold text-[#6e796b] transition hover:text-[#173d2c]"><span aria-hidden="true">←</span> Back to site</NuxtLink>
        </header>

        <div class="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <div class="mb-7">
            <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#779647]">Account access</p>
            <h2 class="font-serif text-4xl tracking-tight text-[#173d2c] sm:text-[42px]">Welcome <em class="font-normal text-[#779647]">back.</em></h2>
            <p class="mt-3 text-sm leading-6 text-[#7a8275]">Log in with the email address and password linked to your account.</p>
          </div>

          <form class="space-y-5" @submit.prevent="handleLogin">
            <div>
              <label for="login-email" class="mb-2 block text-xs font-bold text-[#364538]">Email address</label>
              <input
                id="login-email"
                name="email"
                type="email"
                v-model="email"
                autocomplete="email"
                placeholder="name@example.com"
                required
                class="w-full rounded-md border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3.5 text-sm text-[#1c3024] outline-none transition placeholder:text-[#a6ada1] focus:border-[#83a94b] focus:bg-white focus:ring-4 focus:ring-[#83a94b]/10"
              >
            </div>

            <div>
              <div class="mb-2 flex items-center justify-between gap-3">
                <label for="login-password" class="block text-xs font-bold text-[#364538]">Password</label>
                <NuxtLink to="/forgot-password" class="text-[11px] font-semibold text-[#6d8a45] hover:underline">Forgot password?</NuxtLink>
              </div>
              <div class="relative">
                <input
                  id="login-password"
                  name="password"
                  :type="showPassword ? 'text' : 'password'"
                  v-model="password"
                  autocomplete="current-password"
                  placeholder="Enter your password"
                  required
                  minlength="1"
                  maxlength="128"
                  class="w-full rounded-md border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3.5 pr-12 text-sm text-[#1c3024] outline-none transition placeholder:text-[#a6ada1] focus:border-[#83a94b] focus:bg-white focus:ring-4 focus:ring-[#83a94b]/10"
                >
                <button
                  type="button"
                  class="absolute inset-y-0 right-0 z-10 flex items-center px-4 text-[#6e796b] hover:text-[#173d2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#83a94b]"
                  :aria-label="showPassword ? 'Hide password' : 'Show password'"
                  :aria-pressed="showPassword"
                  @click.prevent.stop="showPassword = !showPassword"
                >
                  <svg v-if="showPassword" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="pointer-events-none size-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.3 4.4 9 7-.2.8-.8 2-1.9 3.1M6.2 6.2C4 7.6 2.5 10 2 12c.7 2.6 4 7 10 7 1.1 0 2.1-.2 3-.5" />
                  </svg>
                  <svg v-else aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="pointer-events-none size-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </div>

            <div class="flex items-center justify-between gap-4 pt-1">
              <label class="flex cursor-pointer items-center gap-2 text-xs text-[#707a6e]">
                <input v-model="remember" type="checkbox" name="remember" class="size-4 rounded border-[#cbd3c3] accent-[#47733b] focus:ring-[#83a94b]">
                Remember me
              </label>
              <span class="text-[10px] text-[#9aa193]">Secure account access</span>
            </div>

            <button type="submit" :disabled="isSubmitting" class="flex w-full items-center justify-center gap-3 rounded-md bg-[#47733b] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#315e31] focus:outline-none focus:ring-4 focus:ring-[#83a94b]/25 disabled:cursor-wait disabled:opacity-70">
              {{ isSubmitting ? 'Logging in…' : 'Log in' }} <span aria-hidden="true">→</span>
            </button>
            <p v-if="notice" role="alert" class="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">{{ notice }}</p>
          </form>

          <div class="my-6 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#a0a798]">
            <span class="h-px flex-1 bg-[#e3e7df]"></span>New to SURHUM AGRO?<span class="h-px flex-1 bg-[#e3e7df]"></span>
          </div>

          <NuxtLink to="/signin" class="flex w-full items-center justify-center rounded-md border border-[#cfd9c6] px-5 py-3 text-xs font-bold text-[#36543a] transition hover:border-[#83a94b] hover:bg-[#f8faf5]">
            Create an account <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>

        <footer class="flex flex-wrap items-center justify-between gap-2 border-t border-[#edf0e9] pt-4 text-[10px] text-[#99a092]">
          <span>© {{ new Date().getFullYear() }} SURHUM AGRO</span>
          <span>Lusaka, Zambia</span>
        </footer>
      </section>
    </div>
  </main>
</template>
