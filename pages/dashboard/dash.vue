<script setup>
definePageMeta({ middleware: 'auth' })
import { defaultProducts } from '../../utils/catalog'

useHead({
  title: 'Dashboard | SURHUM AGRO',
  meta: [{ name: 'description', content: 'Your SURHUM AGRO farming and product enquiry dashboard.' }]
})

const { data: session } = await useFetch('/api/auth/me')
const userInitial = computed(() => session.value?.user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U')
const { data: availableProducts } = await useFetch('/api/products', {
  default: () => defaultProducts
})
const productList = computed(() => availableProducts.value?.length ? availableProducts.value : defaultProducts)
const activeProductIndex = ref(0)
const activeProduct = computed(() => productList.value[activeProductIndex.value] || defaultProducts[0])
const carouselPaused = ref(false)
const showLogoutConfirmation = ref(false)
let carouselTimer

function moveProductSlide(step) {
  const count = productList.value.length
  if (count < 2) return
  activeProductIndex.value = (activeProductIndex.value + step + count) % count
}

onMounted(() => {
  carouselTimer = window.setInterval(() => {
    if (!carouselPaused.value) moveProductSlide(1)
  }, 1500)
})

onBeforeUnmount(() => window.clearInterval(carouselTimer))

const shortcuts = [
  { title: 'Fertiliser', description: 'Explore crop nutrition options', icon: '🌱', to: '/products/fertiliser', tone: 'bg-[#edf3e5]' },
  { title: 'Water pumps', description: 'Find water pump options', icon: '💧', to: '/products/water-pump', tone: 'bg-[#e8f1ef]' },
  { title: 'Drip irrigation', description: 'Explore pipes and irrigation', icon: '〰️', to: '/products/drip-irrigation-pipes', tone: 'bg-[#f3efe2]' },
  { title: 'Crop protection', description: 'View insecticides and pesticides', icon: '🛡️', to: '/products/insecticides-pesticides', tone: 'bg-[#f0eee8]' }
]

async function confirmLogout() {
  await $fetch('/api/auth/logout', { method: 'POST' }).catch(() => undefined)
  await navigateTo('/')
}
</script>

<template>
  <main class="min-h-screen bg-[#f5f6f1] text-[#203126] lg:flex">
    <aside class="hidden w-64 shrink-0 flex-col bg-[#173d2c] px-5 py-7 text-white lg:flex">
      <NuxtLink to="/dashboard/dash" class="mb-12 inline-flex items-center gap-3" aria-label="Dashboard home">
        <SiteBrandMark class="grid size-10 place-items-center rounded-full border border-lime-200/70 font-serif text-xl" />
        <span class="text-sm font-extrabold tracking-tight">SURHUM <span class="text-lime-300">AGRO</span><small class="mt-1 block text-[8px] font-medium tracking-[0.22em] text-white/60">FARMING THE FUTURE</small></span>
      </NuxtLink>

      <p class="mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">Workspace</p>
      <nav class="space-y-1" aria-label="Dashboard navigation">
        <NuxtLink to="/dashboard/dash" aria-current="page" class="flex items-center gap-3 rounded-lg bg-white/10 px-3 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/10">
          <span class="text-base text-lime-200" aria-hidden="true">◫</span> Overview
        </NuxtLink>
        <NuxtLink to="/products" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
          <span class="text-base" aria-hidden="true">▦</span> Browse products
        </NuxtLink>
        <NuxtLink to="/dashboard/orders" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
          <span class="text-base" aria-hidden="true">▤</span> Order history
        </NuxtLink>
        <NuxtLink to="/dashboard/profile" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
          <span class="text-base" aria-hidden="true">♙</span> My profile
        </NuxtLink>
        <button type="button" @click="showLogoutConfirmation = true" class="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
          <span class="text-base" aria-hidden="true">⎋</span> Log out
        </button>
        <a href="mailto:humblemk40@gmail.com" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
          <span class="text-base" aria-hidden="true">✉</span> Contact support
        </a>
      </nav>

      <div class="mt-auto rounded-xl border border-white/10 bg-white/[0.06] p-4">
        <span class="mb-3 grid size-9 place-items-center rounded-full bg-lime-200/10 text-lg text-lime-200" aria-hidden="true">✳</span>
        <p class="mb-1 text-xs font-semibold text-white">Here to help your farm grow</p>
        <p class="mb-3 text-[10px] leading-5 text-white/60">Questions about a product? Talk to our Lusaka team.</p>
        <a href="mailto:humblemk40@gmail.com" class="text-[10px] font-bold text-lime-200 hover:text-white">Contact our team ↗</a>
      </div>
      <NuxtLink to="/dashboard/dash" class="mt-5 px-3 py-2 text-xs text-white/60 transition hover:text-white">← Dashboard home</NuxtLink>
    </aside>

    <div class="min-w-0 flex-1">
      <header class="flex h-[72px] items-center justify-between border-b border-[#e7eae2] bg-white px-5 sm:px-8 lg:px-10">
        <NuxtLink to="/dashboard/dash" class="inline-flex items-center gap-2 text-sm font-extrabold tracking-tight text-[#173d2c] lg:hidden">
          <SiteBrandMark class="grid size-9 place-items-center rounded-full border border-[#83a94b] font-serif text-lg" />
          <span>SURHUM <span class="text-[#83a94b]">AGRO</span></span>
        </NuxtLink>
        <span class="hidden text-xs font-medium text-[#838c7e] lg:block">CUSTOMER DASHBOARD <span class="mx-2 text-[#bdc5b7]">/</span> OVERVIEW</span>
        <div class="ml-auto flex items-center gap-4">
          <a href="mailto:humblemk40@gmail.com" class="hidden text-xs font-semibold text-[#5c6e5b] transition hover:text-[#173d2c] sm:block">Help &amp; support</a>
          <NuxtLink to="/dashboard/profile" aria-label="Open profile" class="grid size-9 place-items-center overflow-hidden rounded-full bg-[#edf3e5] text-sm font-bold text-[#47733b]">
            <img v-if="session?.user?.profileImage" :src="session.user.profileImage" alt="" class="size-full object-cover">
            <span v-else>{{ userInitial }}</span>
          </NuxtLink>
        </div>
      </header>

      <nav class="flex gap-4 overflow-x-auto border-b border-[#e7eae2] bg-white px-5 py-3 text-xs font-semibold text-[#5c6e5b] lg:hidden" aria-label="Dashboard navigation">
        <NuxtLink to="/dashboard/dash" aria-current="page" class="text-[#47733b]">Overview</NuxtLink><NuxtLink to="/dashboard/orders">Order history</NuxtLink><NuxtLink to="/products">Products</NuxtLink><NuxtLink to="/dashboard/profile">My profile</NuxtLink>
      </nav>

      <div class="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div class="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#779647]">Your farming hub</p>
            <h1 class="font-serif text-4xl tracking-tight text-[#173d2c] sm:text-5xl">Welcome to your<br class="sm:hidden"> dashboard.</h1>
            <p class="mt-3 max-w-xl text-sm leading-6 text-[#7b8478]">Explore agricultural products, contact our team, and find support for your farm.</p>
          </div>
          <div class="flex flex-wrap gap-3">
            <NuxtLink to="/products" class="inline-flex w-fit items-center justify-center gap-3 rounded-lg bg-[#47733b] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#315e31]">Browse products <span aria-hidden="true">↗</span></NuxtLink>
            <NuxtLink to="/products#product-contact" class="inline-flex w-fit items-center justify-center gap-3 rounded-lg border border-[#cfd9c6] bg-white px-5 py-3 text-xs font-bold text-[#36543a] shadow-sm transition hover:border-[#83a94b]">Contact our team <span aria-hidden="true">↗</span></NuxtLink>
          </div>
        </div>

        <section
          class="mb-8 overflow-hidden rounded-2xl border border-[#e5e9e0] bg-white shadow-sm"
          aria-label="Available products slideshow"
          @mouseenter="carouselPaused = true"
          @mouseleave="carouselPaused = false"
          @focusin="carouselPaused = true"
          @focusout="carouselPaused = false"
        >
          <div class="grid md:grid-cols-[1fr_1.1fr]">
            <div class="relative min-h-56 bg-[#e8ecdf] md:min-h-80">
              <img :src="activeProduct?.images?.[0] || activeProduct?.image" :alt="activeProduct?.imageAlt || activeProduct?.name" class="absolute inset-0 size-full object-cover">
              <span class="absolute left-4 top-4 rounded bg-[#173d2c]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-white">{{ activeProduct?.category }}</span>
            </div>
            <div class="flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-10">
              <p class="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#829075]">Explore the product range</p>
              <h2 class="font-serif text-3xl text-[#173d2c] sm:text-4xl">{{ activeProduct?.name }}</h2>
              <p class="mt-3 line-clamp-3 text-sm leading-6 text-[#7b8478]">{{ activeProduct?.summary || activeProduct?.description }}</p>
              <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
                <NuxtLink v-if="activeProduct" :to="`/products/${activeProduct.id}`" class="inline-flex items-center gap-2 rounded-lg bg-[#47733b] px-4 py-3 text-xs font-bold text-white hover:bg-[#315e31]">View product <span aria-hidden="true">→</span></NuxtLink>
                <div class="flex items-center gap-2" aria-label="Product slide controls">
                  <button type="button" aria-label="Previous product" class="grid size-9 place-items-center rounded-full border border-[#dce3d5] text-[#36543a] hover:bg-[#f1f4ec]" @click="moveProductSlide(-1)">←</button>
                  <button type="button" aria-label="Next product" class="grid size-9 place-items-center rounded-full border border-[#dce3d5] text-[#36543a] hover:bg-[#f1f4ec]" @click="moveProductSlide(1)">→</button>
                </div>
              </div>
              <div class="mt-5 flex flex-wrap gap-1.5" role="group" aria-label="Choose a product slide">
                <button v-for="(product, index) in productList" :key="product.id" type="button" :aria-label="`Show ${product.name}`" :aria-pressed="activeProductIndex === index" :class="['h-1.5 rounded-full transition-all', activeProductIndex === index ? 'w-7 bg-[#47733b]' : 'w-2 bg-[#d7dfcf] hover:bg-[#9caf83]']" @click="activeProductIndex = index"></button>
              </div>
            </div>
          </div>
        </section>

        <section class="relative mb-8 overflow-hidden rounded-2xl bg-[#1c4931] p-6 text-white sm:p-8 lg:p-10">
          <div aria-hidden="true" class="absolute -right-10 -top-20 size-64 rounded-full border border-white/10 sm:size-80"></div>
          <div aria-hidden="true" class="absolute -right-2 -top-12 size-48 rounded-full border border-white/10 sm:size-64"></div>
          <div class="relative max-w-xl">
            <p class="mb-3 text-[9px] font-bold uppercase tracking-[0.22em] text-lime-200">Growing agriculture, creating opportunities</p>
            <h2 class="font-serif text-3xl leading-tight tracking-tight sm:text-4xl">What does your farm<br class="hidden sm:block"> need this season?</h2>
            <p class="mt-3 max-w-lg text-xs leading-6 text-white/75 sm:text-sm">Find fertiliser, water pumps, drip irrigation pipes, insecticides and pesticides in our product range.</p>
            <NuxtLink to="/products" class="mt-5 inline-flex items-center gap-3 rounded-md bg-lime-200 px-4 py-3 text-xs font-bold text-[#193c28] transition hover:bg-white">Explore the product range <span aria-hidden="true">→</span></NuxtLink>
          </div>
        </section>

        <section class="mb-8" aria-labelledby="quick-links-title">
          <div class="mb-4 flex items-end justify-between gap-4">
            <div><p class="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#829075]">Product shortcuts</p><h2 id="quick-links-title" class="font-serif text-2xl text-[#173d2c]">What are you looking for?</h2></div>
            <NuxtLink to="/products" class="hidden text-xs font-semibold text-[#66843c] hover:underline sm:block">See all products →</NuxtLink>
          </div>
          <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <NuxtLink v-for="item in shortcuts" :key="item.title" :to="item.to" class="group rounded-xl border border-[#e5e9e0] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#cbd8bd] hover:shadow-md">
              <span :class="['mb-4 grid size-10 place-items-center rounded-lg text-lg', item.tone]" aria-hidden="true">{{ item.icon }}</span>
              <span class="block text-sm font-bold text-[#294432]">{{ item.title }}</span>
              <span class="mt-1 flex items-center justify-between text-[10px] text-[#889184]"><span>{{ item.description }}</span><span class="ml-2 text-[#779647] transition group-hover:translate-x-1">→</span></span>
            </NuxtLink>
          </div>
        </section>

        <div class="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <section id="enquiries" class="rounded-xl border border-[#e5e9e0] bg-white p-5 sm:p-6" aria-labelledby="enquiries-title">
            <div class="flex items-center justify-between gap-4"><div><p class="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#829075]">Your activity</p><h2 id="enquiries-title" class="font-serif text-2xl text-[#173d2c]">Product enquiries</h2></div><span class="grid size-10 place-items-center rounded-full bg-[#f0f3eb] text-lg text-[#789648]" aria-hidden="true">↗</span></div>
            <div class="mt-5 rounded-lg border border-dashed border-[#dce3d5] bg-[#fafbf8] px-5 py-7 text-center">
              <span class="mx-auto mb-3 grid size-10 place-items-center rounded-full bg-[#edf3e5] text-[#6c8a43]" aria-hidden="true">✉</span>
              <p class="text-sm font-semibold text-[#405342]">Ask us about a product</p>
              <p class="mx-auto mt-1 max-w-sm text-xs leading-5 text-[#8a9286]">Send a product enquiry or request a quote. Our team will reply using the contact details you provide.</p>
              <NuxtLink to="/products" class="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#66843c] hover:underline">Browse products <span>↗</span></NuxtLink>
            </div>
          </section>

          <section class="rounded-xl border border-[#e5e9e0] bg-white p-5 sm:p-6" aria-labelledby="support-title">
            <p class="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#829075]">We’re here for you</p><h2 id="support-title" class="font-serif text-2xl text-[#173d2c]">Need a hand?</h2>
            <p class="mt-2 text-xs leading-5 text-[#7b8478]">Our Lusaka team can help with product availability and general enquiries.</p>
            <div class="mt-5 space-y-3 border-t border-[#edf0e9] pt-4 text-xs">
              <a href="tel:+260963445484" class="flex items-center gap-3 font-semibold text-[#435644] hover:text-[#66843c]"><span class="grid size-8 place-items-center rounded-full bg-[#edf3e5] text-[#66843c]">☎</span>+260 963 445 484</a>
              <a href="mailto:humblemk40@gmail.com" class="flex items-center gap-3 font-semibold text-[#435644] hover:text-[#66843c]"><span class="grid size-8 place-items-center rounded-full bg-[#edf3e5] text-[#66843c]">✉</span>humblemk40@gmail.com</a>
              <p class="flex items-center gap-3 text-[#778072]"><span class="grid size-8 place-items-center rounded-full bg-[#edf3e5] text-[#66843c]">⌖</span>Lusaka, Zambia</p>
            </div>
          </section>
        </div>

        <footer class="mt-8 flex flex-col gap-2 border-t border-[#e3e8df] pt-5 text-[10px] text-[#99a092] sm:flex-row sm:items-center sm:justify-between">
          <span>© {{ new Date().getFullYear() }} SURHUM AGRO</span>
          <NuxtLink to="/dashboard/dash" class="font-semibold text-[#73816e] hover:text-[#173d2c]">Dashboard home ↑</NuxtLink>
        </footer>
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
