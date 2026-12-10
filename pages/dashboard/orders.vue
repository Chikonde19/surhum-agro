<script setup>
definePageMeta({ middleware: 'auth' })
const showLogoutConfirmation = ref(false)

useHead({
  title: 'Order history | SURHUM AGRO',
  meta: [{ name: 'description', content: 'Review your SURHUM AGRO order and quote request history.' }]
})

const { data: orders, pending, error, refresh } = await useFetch('/api/orders', {
  default: () => []
})

const statusLabel = (status) => ({
  pending: 'Pending',
  in_review: 'In review',
  quoted: 'Quote ready',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled'
}[status] || status)

const statusStyle = (status) => ({
  pending: 'bg-amber-50 text-amber-800',
  in_review: 'bg-blue-50 text-blue-800',
  quoted: 'bg-violet-50 text-violet-800',
  confirmed: 'bg-green-50 text-green-800',
  completed: 'bg-[#edf3e5] text-[#36543a]',
  cancelled: 'bg-red-50 text-red-800'
}[status] || 'bg-gray-50 text-gray-700')

const formatDate = (value) => value ? new Date(value).toLocaleDateString(undefined, {
  year: 'numeric', month: 'short', day: 'numeric'
}) : '—'

async function confirmLogout() {
  await $fetch('/api/auth/logout', { method: 'POST' }).catch(() => undefined)
  await navigateTo('/login')
}
</script>

<template>
  <main class="min-h-screen bg-[#f5f6f1] text-[#203126] lg:flex">
    <aside class="hidden w-64 shrink-0 flex-col bg-[#173d2c] px-5 py-7 text-white lg:flex">
      <NuxtLink to="/dashboard/dash" class="mb-12 inline-flex items-center gap-3" aria-label="Dashboard home">
        <span class="grid size-10 place-items-center rounded-full border border-lime-200/70 font-serif text-xl">S</span>
        <span class="text-sm font-extrabold tracking-tight">SURHUM <span class="text-lime-300">AGRO</span><small class="mt-1 block text-[8px] font-medium tracking-[0.22em] text-white/60">FARMING THE FUTURE</small></span>
      </NuxtLink>
      <p class="mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">Workspace</p>
      <nav class="space-y-1" aria-label="Dashboard navigation">
        <NuxtLink to="/dashboard/dash" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 hover:bg-white/10 hover:text-white">◫ Overview</NuxtLink>
        <NuxtLink to="/dashboard/orders" aria-current="page" class="flex items-center gap-3 rounded-lg bg-white/10 px-3 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/10">▤ Order history</NuxtLink>
        <NuxtLink to="/products" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 hover:bg-white/10 hover:text-white">▦ Browse products</NuxtLink>
        <NuxtLink to="/dashboard/profile" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 hover:bg-white/10 hover:text-white">♙ My profile</NuxtLink>
        <button type="button" class="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-white/70 hover:bg-white/10 hover:text-white" @click="showLogoutConfirmation = true">⎋ Log out</button>
      </nav>
      <NuxtLink to="/dashboard/dash" class="mt-auto px-3 py-2 text-xs text-white/60 hover:text-white">← Dashboard home</NuxtLink>
    </aside>

    <div class="min-w-0 flex-1">
      <header class="flex h-[72px] items-center justify-between border-b border-[#e7eae2] bg-white px-5 sm:px-8 lg:px-10">
        <NuxtLink to="/dashboard/dash" class="text-sm font-extrabold tracking-tight text-[#173d2c] lg:hidden">SURHUM <span class="text-[#83a94b]">AGRO</span></NuxtLink>
        <span class="hidden text-xs font-medium text-[#838c7e] lg:block">CUSTOMER DASHBOARD <span class="mx-2 text-[#bdc5b7]">/</span> ORDER HISTORY</span>
        <NuxtLink to="/dashboard/profile" class="ml-auto text-xs font-semibold text-[#5c6e5b] hover:text-[#173d2c]">My profile</NuxtLink>
      </header>

      <nav class="flex gap-4 overflow-x-auto border-b border-[#e7eae2] bg-white px-5 py-3 text-xs font-semibold text-[#5c6e5b] lg:hidden" aria-label="Dashboard navigation">
        <NuxtLink to="/dashboard/dash">Overview</NuxtLink><NuxtLink to="/dashboard/orders" aria-current="page" class="text-[#47733b]">Order history</NuxtLink><NuxtLink to="/products">Products</NuxtLink><NuxtLink to="/dashboard/profile">My profile</NuxtLink>
      </nav>

      <div class="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p class="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#779647]">Your activity</p><h1 class="font-serif text-4xl text-[#173d2c] sm:text-5xl">Order history.</h1><p class="mt-3 text-sm leading-6 text-[#7b8478]">Track your order and quote requests and see updates from our team.</p></div>
          <NuxtLink to="/products" class="inline-flex w-fit rounded-lg bg-[#47733b] px-5 py-3 text-xs font-bold text-white hover:bg-[#315e31]">Browse products ↗</NuxtLink>
        </div>

        <p v-if="error" role="alert" class="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">Could not load your order history. Please refresh and try again.</p>
        <div v-if="pending" class="rounded-xl border border-[#e5e9e0] bg-white p-8 text-center text-sm text-[#7b8478]">Loading your orders…</div>
        <div v-else-if="orders?.length" class="space-y-4">
          <article v-for="order in orders" :key="order.id" class="rounded-xl border border-[#e5e9e0] bg-white p-5 shadow-sm sm:p-6">
            <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div><p class="text-[9px] font-bold uppercase tracking-[0.18em] text-[#829075]">Order request · {{ formatDate(order.createdAt) }}</p><h2 class="mt-2 font-serif text-2xl text-[#173d2c]">{{ order.productName }}</h2><p class="mt-1 text-sm text-[#697568]">Quantity: {{ order.quantity }}</p></div>
              <span :class="['w-fit rounded-full px-3 py-1.5 text-[10px] font-bold', statusStyle(order.status)]">{{ statusLabel(order.status) }}</span>
            </div>
            <p v-if="order.message" class="mt-4 whitespace-pre-wrap rounded-lg bg-[#fafbf8] p-3 text-xs leading-5 text-[#697568]">{{ order.message }}</p>
            <p v-if="order.quoteAmount != null" class="mt-4 border-t border-[#edf0e9] pt-4 text-sm text-[#526252]">Quote: <strong class="text-[#173d2c]">{{ new Intl.NumberFormat('en-ZM', { style: 'currency', currency: order.currency || 'ZMW' }).format(order.quoteAmount) }}</strong></p>
          </article>
        </div>
        <section v-else class="rounded-xl border border-dashed border-[#cfd9c6] bg-white px-6 py-12 text-center">
          <span class="mx-auto grid size-12 place-items-center rounded-full bg-[#edf3e5] text-xl text-[#66843c]" aria-hidden="true">▤</span>
          <h2 class="mt-4 font-serif text-2xl text-[#173d2c]">No orders yet</h2>
          <p class="mx-auto mt-2 max-w-md text-sm leading-6 text-[#7b8478]">When you request a quote for a product, it will appear here with its status and any quote from our team.</p>
          <NuxtLink to="/products" class="mt-5 inline-flex rounded-lg bg-[#47733b] px-5 py-3 text-xs font-bold text-white hover:bg-[#315e31]">Explore products ↗</NuxtLink>
        </section>
      </div>
    </div>
  </main>
  <Teleport to="body">
    <div v-if="showLogoutConfirmation" class="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" @click.self="showLogoutConfirmation = false">
      <section role="dialog" aria-modal="true" aria-labelledby="customer-logout-title" class="w-full max-w-sm rounded-xl bg-white p-6 text-[#203126] shadow-2xl">
        <h2 id="customer-logout-title" class="font-serif text-2xl text-[#173d2c]">Log out?</h2>
        <p class="mt-3 text-sm leading-6 text-[#637064]">Are you sure you want to log out?</p>
        <div class="mt-6 flex justify-end gap-3">
          <button type="button" class="rounded-lg border border-[#cfd9c6] px-4 py-2.5 text-sm font-semibold text-[#36543a] hover:bg-[#f5f7f1]" @click="showLogoutConfirmation = false">No</button>
          <button type="button" class="rounded-lg bg-[#47733b] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#315e31]" @click="confirmLogout">Yes, log out</button>
        </div>
      </section>
    </div>
  </Teleport>
</template>
