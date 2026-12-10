<script setup>
useHead({ title: 'Reset password | SURHUM AGRO' })

const route = useRoute()
const password = ref('')
const confirmPassword = ref('')
const message = ref('')
const error = ref('')
const isSubmitting = ref(false)
const token = computed(() => typeof route.query.token === 'string' ? route.query.token : '')

async function resetPassword() {
  message.value = ''
  error.value = ''
  if (password.value !== confirmPassword.value) {
    error.value = 'The passwords do not match.'
    return
  }

  isSubmitting.value = true
  try {
    const result = await $fetch('/api/auth/reset-password', {
      method: 'POST',
      body: { token: token.value, password: password.value }
    })
    message.value = result.message
    password.value = ''
    confirmPassword.value = ''
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not reset your password. Request a new link and try again.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-[#f4f5ef] px-4 py-10 text-[#1c3024]">
    <section class="w-full max-w-md rounded-2xl bg-white p-7 shadow-xl sm:p-10">
      <NuxtLink to="/login" class="text-xs font-semibold text-[#66843c] hover:underline">← Back to login</NuxtLink>
      <p class="mb-2 mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#779647]">Account access</p>
      <h1 class="font-serif text-4xl tracking-tight text-[#173d2c]">Choose a new password</h1>
      <p class="mt-3 text-sm leading-6 text-[#7a8275]">Use at least 10 characters. This reset link can only be used once.</p>

      <form class="mt-7 space-y-5" @submit.prevent="resetPassword">
        <div>
          <label for="new-password" class="mb-2 block text-xs font-bold text-[#364538]">New password</label>
          <input id="new-password" v-model="password" type="password" autocomplete="new-password" minlength="10" maxlength="128" required class="w-full rounded-md border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3.5 text-sm outline-none focus:border-[#83a94b] focus:ring-4 focus:ring-[#83a94b]/10">
        </div>
        <div>
          <label for="confirm-new-password" class="mb-2 block text-xs font-bold text-[#364538]">Confirm new password</label>
          <input id="confirm-new-password" v-model="confirmPassword" type="password" autocomplete="new-password" minlength="10" maxlength="128" required class="w-full rounded-md border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3.5 text-sm outline-none focus:border-[#83a94b] focus:ring-4 focus:ring-[#83a94b]/10">
        </div>
        <button :disabled="isSubmitting || !token" class="w-full rounded-md bg-[#47733b] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#315e31] disabled:opacity-60">
          {{ isSubmitting ? 'Saving…' : 'Change password' }}
        </button>
      </form>

      <p v-if="message" role="status" class="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-900">{{ message }} <NuxtLink to="/login" class="font-bold underline">Log in</NuxtLink></p>
      <p v-if="error" role="alert" class="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">{{ error }}</p>
      <p v-if="!token" role="alert" class="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">This link is missing its reset token. Request a new one from the login page.</p>
    </section>
  </main>
</template>
