<script setup>
useHead({ title: 'Forgot password | SURHUM AGRO' })

const email = ref('')
const message = ref('')
const error = ref('')
const isSubmitting = ref(false)

async function requestReset() {
  message.value = ''
  error.value = ''
  isSubmitting.value = true
  try {
    const result = await $fetch('/api/auth/forgot-password', {
      method: 'POST',
      body: { email: email.value }
    })
    message.value = result.message
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not request a reset link. Please try again.'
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
      <h1 class="font-serif text-4xl tracking-tight text-[#173d2c]">Forgot your password?</h1>
      <p class="mt-3 text-sm leading-6 text-[#7a8275]">Enter your account email and we’ll send a link to choose a new password.</p>

      <form class="mt-7 space-y-5" @submit.prevent="requestReset">
        <div>
          <label for="reset-email" class="mb-2 block text-xs font-bold text-[#364538]">Email address</label>
          <input id="reset-email" v-model="email" type="email" autocomplete="email" required class="w-full rounded-md border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3.5 text-sm outline-none focus:border-[#83a94b] focus:ring-4 focus:ring-[#83a94b]/10">
        </div>
        <button :disabled="isSubmitting" class="w-full rounded-md bg-[#47733b] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#315e31] disabled:opacity-60">
          {{ isSubmitting ? 'Sending…' : 'Send reset link' }}
        </button>
      </form>

      <p v-if="message" role="status" class="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-900">{{ message }}</p>
      <p v-if="error" role="alert" class="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">{{ error }}</p>
    </section>
  </main>
</template>
