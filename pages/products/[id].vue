<script setup>
definePageMeta({ middleware: 'auth' })

import { defaultProducts } from '../../utils/catalog'

const route = useRoute()
const productId = computed(() => String(route.params.id || ''))
const selectedImageIndex = ref(0)
const { data: storedProduct, error: productError } = await useFetch(() => `/api/products/${encodeURIComponent(productId.value)}`)
const product = computed(() => {
  if (storedProduct.value) return storedProduct.value
  if (productError.value?.statusCode === 404) return null
  return defaultProducts.find((item) => item.id === productId.value)
})
const productImages = computed(() => product.value?.images?.length
  ? product.value.images
  : product.value?.image
    ? [product.value.image]
    : [])

watch(productId, () => {
  selectedImageIndex.value = 0
})

const { data: authSession } = await useFetch('/api/auth/me')

const enquiry = reactive({ phone: '', message: '' })
const orderRequest = reactive({ phone: '', quantity: 1, message: '' })
const enquiryNotice = ref('')
const orderNotice = ref('')
const isSendingEnquiry = ref(false)
const isSendingOrder = ref(false)

async function submitEnquiry() {
  if (!product.value) return
  enquiryNotice.value = ''
  isSendingEnquiry.value = true
  try {
    const response = await $fetch('/api/enquiries', {
      method: 'POST',
      body: { ...enquiry, productId: product.value.id }
    })
    enquiryNotice.value = response.message
    Object.assign(enquiry, { phone: '', message: '' })
  } catch (error) {
    enquiryNotice.value = error?.data?.statusMessage || 'Unable to send your enquiry right now.'
  } finally {
    isSendingEnquiry.value = false
  }
}

async function submitOrderRequest() {
  if (!product.value || authSession.value?.user?.role !== 'customer') return
  orderNotice.value = ''
  isSendingOrder.value = true
  try {
    const response = await $fetch('/api/orders', {
      method: 'POST',
      body: { ...orderRequest, productId: product.value.id }
    })
    orderNotice.value = response.message
    Object.assign(orderRequest, { phone: '', quantity: 1, message: '' })
  } catch (error) {
    orderNotice.value = error?.data?.statusMessage || 'Unable to send your order request right now.'
  } finally {
    isSendingOrder.value = false
  }
}

useHead(() => ({
  title: product.value ? `${product.value.name} | SURHUM AGRO` : 'Product not found | SURHUM AGRO',
  meta: [{
    name: 'description',
    content: product.value?.summary || 'Explore agricultural products from SURHUM AGRO in Lusaka, Zambia.'
  }]
}))
</script>

<template>
  <main class="product-detail-page">
    <header class="detail-header">
      <nav class="detail-wrap detail-nav" aria-label="Main navigation">
        <NuxtLink to="/" class="detail-brand" aria-label="SURHUM AGRO home">
          <SiteBrandMark class="detail-brand-mark" />
          <span>SURHUM <b>AGRO</b><small>FARMING THE FUTURE</small></span>
        </NuxtLink>
        <div class="detail-nav-links">
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/products">Products</NuxtLink>
          <NuxtLink to="/about">About us</NuxtLink>
        </div>
        <a class="detail-nav-cta" href="mailto:humblemk40@gmail.com">Contact us <span>↗</span></a>
      </nav>
    </header>

    <template v-if="product">
      <section class="detail-hero">
        <div class="detail-wrap">
          <nav class="detail-breadcrumb" aria-label="Breadcrumb">
            <NuxtLink to="/">Home</NuxtLink><span>/</span><NuxtLink to="/products">Products</NuxtLink><span>/</span><span>{{ product.name }}</span>
          </nav>
          <div class="detail-grid">
            <div class="detail-image-gallery">
              <div class="detail-image-wrap">
                <img :src="productImages[selectedImageIndex] || product.image" :alt="product.imageAlt">
                <span class="detail-product-icon" aria-hidden="true">{{ product.icon }}</span>
              </div>
              <div v-if="productImages.length > 1" class="detail-image-thumbnails" aria-label="Product photos">
                <button
                  v-for="(image, index) in productImages"
                  :key="`${index}-${image.slice(0, 40)}`"
                  type="button"
                  :aria-label="`Show product photo ${index + 1}`"
                  :aria-pressed="selectedImageIndex === index"
                  :class="['detail-image-thumbnail', selectedImageIndex === index ? 'is-selected' : '']"
                  @click="selectedImageIndex = index"
                >
                  <img :src="image" :alt="''">
                </button>
              </div>
            </div>
            <div class="detail-copy">
              <p class="detail-eyebrow">{{ product.category }}</p>
              <h1>{{ product.name }}</h1>
              <p class="detail-summary">{{ product.summary }}</p>
              <p v-if="product.price != null" class="mt-3 text-lg font-bold text-[#47733b]">{{ new Intl.NumberFormat('en-ZM', { style: 'currency', currency: 'ZMW' }).format(product.price) }}</p>
              <p class="detail-description">{{ product.description }}</p>
              <a class="detail-button" href="#contact-product">Enquire or request a quote <span>↗</span></a>
              <a class="detail-phone" href="tel:+260963445484">Or call +260 963 445 484</a>
            </div>
          </div>
        </div>
      </section>

      <section class="detail-info-section">
        <div class="detail-wrap detail-info-grid">
          <div><p class="detail-eyebrow">PRODUCT INFORMATION</p><h2>Let’s find the<br><em>right fit for your farm.</em></h2></div>
          <div>
            <p class="detail-info-intro">Product options and availability can change. Contact our team to confirm current stock, specifications and suitability for your needs.</p>
            <ul class="detail-points"><li v-for="point in product.points" :key="point">{{ point }}</li></ul>
          </div>
        </div>
      </section>

      <section id="contact-product" class="detail-info-section">
        <div class="detail-wrap">
          <p class="detail-eyebrow">CONTACT OUR TEAM</p>
          <h2>Ask about {{ product.name }}<br><em>or request a quote.</em></h2>
          <p class="detail-info-intro">Order requests are quote requests. Our team will confirm availability and pricing with you; this site does not take payment.</p>

          <div class="mt-8 grid gap-6 lg:grid-cols-2">
            <form v-if="authSession?.user?.role === 'customer'" class="space-y-4 rounded-xl border border-[#dce3d5] bg-white p-5" @submit.prevent="submitEnquiry">
              <h3 class="text-lg font-bold text-[#173d2c]">Product enquiry</h3>
              <p class="text-sm text-[#637064]">Enquiring as <strong>{{ authSession.user.name }}</strong> ({{ authSession.user.email }})</p>
              <label class="block text-sm font-semibold text-[#364538]">Contact phone<input v-model.trim="enquiry.phone" required type="tel" minlength="5" maxlength="30" class="mt-1 w-full rounded border border-[#dce2d6] px-3 py-2 font-normal" autocomplete="tel"></label>
              <label class="block text-sm font-semibold text-[#364538]">How can we help?<textarea v-model.trim="enquiry.message" required minlength="5" maxlength="2000" rows="4" class="mt-1 w-full rounded border border-[#dce2d6] px-3 py-2 font-normal"></textarea></label>
              <button :disabled="isSendingEnquiry" class="rounded bg-[#47733b] px-4 py-3 text-sm font-bold text-white disabled:opacity-60">{{ isSendingEnquiry ? 'Sending…' : 'Send enquiry' }}</button>
              <p v-if="enquiryNotice" role="status" class="text-sm text-[#47733b]">{{ enquiryNotice }}</p>
            </form>
            <div v-else class="space-y-4 rounded-xl border border-[#dce3d5] bg-white p-5">
              <h3 class="text-lg font-bold text-[#173d2c]">Sign in to send an enquiry</h3>
              <p class="text-sm leading-6 text-[#637064]">Use your customer account so we can include your name and email with your enquiry.</p>
              <div v-if="!authSession?.authenticated" class="flex flex-wrap gap-3">
                <NuxtLink :to="{ path: '/signin', query: { redirect: `${route.path}#contact-product` } }" class="rounded bg-[#47733b] px-4 py-3 text-sm font-bold text-white">Register first</NuxtLink>
                <NuxtLink :to="{ path: '/login', query: { redirect: `${route.path}#contact-product` } }" class="rounded border border-[#cfd9c6] px-4 py-3 text-sm font-bold text-[#36543a]">Log in</NuxtLink>
              </div>
              <NuxtLink v-else to="/products" class="inline-flex rounded border border-[#cfd9c6] px-4 py-3 text-sm font-bold text-[#36543a]">Browse products</NuxtLink>
            </div>

            <form v-if="authSession?.user?.role === 'customer'" class="space-y-4 rounded-xl border border-[#dce3d5] bg-white p-5" @submit.prevent="submitOrderRequest">
              <h3 class="text-lg font-bold text-[#173d2c]">Request an order quote</h3>
              <p class="text-sm text-[#637064]">Requesting as <strong>{{ authSession.user.name }}</strong> ({{ authSession.user.email }})</p>
              <label class="block text-sm font-semibold text-[#364538]">Contact phone<input v-model.trim="orderRequest.phone" required type="tel" minlength="5" maxlength="30" class="mt-1 w-full rounded border border-[#dce2d6] px-3 py-2 font-normal" autocomplete="tel"></label>
              <label class="block text-sm font-semibold text-[#364538]">Quantity<input v-model.number="orderRequest.quantity" required type="number" min="1" max="100000" class="mt-1 w-full rounded border border-[#dce2d6] px-3 py-2 font-normal"></label>
              <label class="block text-sm font-semibold text-[#364538]">Notes (optional)<textarea v-model.trim="orderRequest.message" maxlength="2000" rows="3" class="mt-1 w-full rounded border border-[#dce2d6] px-3 py-2 font-normal"></textarea></label>
              <button :disabled="isSendingOrder" class="rounded bg-[#173d2c] px-4 py-3 text-sm font-bold text-white disabled:opacity-60">{{ isSendingOrder ? 'Sending…' : 'Request quote' }}</button>
              <p v-if="orderNotice" role="status" class="text-sm text-[#47733b]">{{ orderNotice }}</p>
            </form>
            <div v-else class="space-y-4 rounded-xl border border-[#dce3d5] bg-white p-5">
              <h3 class="text-lg font-bold text-[#173d2c]">Register to place an order</h3>
              <p class="text-sm leading-6 text-[#637064]">You need a customer account before you can request an order quote. Register or log in to continue.</p>
              <div v-if="!authSession?.authenticated" class="flex flex-wrap gap-3">
                <NuxtLink :to="{ path: '/signin', query: { redirect: `${route.path}#contact-product` } }" class="rounded bg-[#47733b] px-4 py-3 text-sm font-bold text-white">Register first</NuxtLink>
                <NuxtLink :to="{ path: '/login', query: { redirect: `${route.path}#contact-product` } }" class="rounded border border-[#cfd9c6] px-4 py-3 text-sm font-bold text-[#36543a]">Log in</NuxtLink>
              </div>
              <NuxtLink v-else to="/products" class="inline-flex rounded border border-[#cfd9c6] px-4 py-3 text-sm font-bold text-[#36543a]">Browse products</NuxtLink>
            </div>
          </div>
        </div>
      </section>
    </template>

    <section v-else class="detail-not-found">
      <div class="detail-wrap">
        <p class="detail-eyebrow">PRODUCT NOT FOUND</p>
        <h1>We couldn’t find<br><em>that product.</em></h1>
        <p>Please browse the current range or contact our team for help.</p>
        <NuxtLink to="/products" class="detail-button">Browse all products <span>→</span></NuxtLink>
      </div>
    </section>

    <footer class="detail-footer">
      <div class="detail-wrap detail-footer-inner">
        <NuxtLink to="/products">← Back to all products</NuxtLink>
        <span>© {{ new Date().getFullYear() }} SURHUM AGRO · Lusaka, Zambia</span>
        <a href="mailto:humblemk40@gmail.com">Email us ↗</a>
      </div>
    </footer>
  </main>
</template>

<style>
.product-detail-page { --detail-forest: #173d2c; --detail-leaf: #83a94b; --detail-lime: #c5df73; --detail-cream: #f5f4ed; --detail-muted: #72796d; color: #202a21; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
.product-detail-page * { box-sizing: border-box; }
.detail-wrap { width: min(1160px, calc(100% - 48px)); margin: 0 auto; }
.product-detail-page a { color: inherit; text-decoration: none; }
.detail-header { position: sticky; top: 0; z-index: 10; background: white; }
.detail-nav { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.detail-brand { display: inline-flex; align-items: center; gap: 10px; color: var(--detail-forest) !important; font-size: 16px; font-weight: 850; letter-spacing: -.04em; line-height: 1; }
.detail-brand b { color: var(--detail-leaf); }
.detail-brand small { display: block; margin-top: 6px; color: #878e7f; font-size: 8px; letter-spacing: .19em; font-weight: 650; }
.detail-brand-mark { width: 37px; height: 37px; display: grid; place-items: center; border: 1px solid var(--detail-leaf); border-radius: 50%; font-family: Georgia, serif; font-size: 21px; font-weight: 500; }
.detail-nav-links { display: flex; gap: 28px; color: #555e53; font-size: 12px; font-weight: 600; }
.detail-nav-links a:hover, .detail-footer a:hover { color: var(--detail-leaf); }
.detail-nav-cta { padding: 10px 0; border-bottom: 1px solid var(--detail-leaf); color: var(--detail-forest) !important; font-size: 12px; font-weight: 700; }
.detail-nav-cta span { margin-left: 8px; color: var(--detail-leaf); }
.detail-hero { padding: 29px 0 78px; background: #fbfbf7; }
.detail-breadcrumb { display: flex; flex-wrap: wrap; gap: 11px; margin-bottom: 28px; color: #7a8175; font-size: 10px; }
.detail-breadcrumb a:hover { color: var(--detail-leaf); }
.detail-breadcrumb span:last-child { color: var(--detail-forest); }
.detail-grid { display: grid; grid-template-columns: 1.05fr .95fr; align-items: center; gap: 75px; }
.detail-image-gallery { min-width: 0; }
.detail-image-wrap { position: relative; min-height: 440px; overflow: hidden; background: #e8ecdf; }
.detail-image-wrap img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.detail-image-thumbnails { display: flex; gap: 10px; margin-top: 12px; overflow-x: auto; }
.detail-image-thumbnail { position: relative; width: 76px; height: 62px; flex: 0 0 auto; overflow: hidden; border: 2px solid transparent; background: #e8ecdf; cursor: pointer; }
.detail-image-thumbnail.is-selected { border-color: var(--detail-leaf); }
.detail-image-thumbnail img { width: 100%; height: 100%; object-fit: cover; }
.detail-product-icon { position: absolute; right: 20px; bottom: 20px; display: grid; width: 52px; height: 52px; place-items: center; border-radius: 50%; background: white; font-size: 23px; }
.detail-eyebrow { margin: 0 0 17px; color: #789648; font-size: 9px; font-weight: 750; letter-spacing: .18em; }
.detail-copy h1, .detail-not-found h1 { margin: 0 0 14px; color: var(--detail-forest); font-family: Georgia, "Times New Roman", serif; font-size: clamp(44px, 5vw, 64px); font-weight: 500; letter-spacing: -.045em; line-height: 1; }
.detail-copy h1 em, .detail-info-grid h2 em, .detail-not-found h1 em { color: #779647; font-weight: 400; }
.detail-summary { margin: 0 0 14px; color: #4f5d4d; font-family: Georgia, serif; font-size: 19px; line-height: 1.45; }
.detail-description { margin: 0 0 22px; color: var(--detail-muted); font-size: 12px; line-height: 1.85; }
.detail-button { min-height: 46px; display: inline-flex; align-items: center; gap: 25px; padding: 0 17px; color: #172b1b !important; background: var(--detail-lime); font-size: 11px; font-weight: 750; }
.detail-button span { font-size: 15px; }
.detail-phone { display: block; width: fit-content; margin-top: 15px; color: var(--detail-forest) !important; font-size: 10px; font-weight: 650; }
.detail-info-section { padding: 72px 0 85px; }
.detail-info-grid { display: grid; grid-template-columns: 1fr .9fr; gap: 75px; }
.detail-info-grid h2 { margin: 0; color: var(--detail-forest); font-family: Georgia, "Times New Roman", serif; font-size: clamp(34px, 4vw, 48px); font-weight: 500; letter-spacing: -.04em; line-height: 1.05; }
.detail-info-intro { margin: 2px 0 20px; color: var(--detail-muted); font-size: 12px; line-height: 1.8; }
.detail-points { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; color: #505c4e; font-size: 11px; }
.detail-points li::before { content: '✓'; margin-right: 10px; color: #789648; font-weight: 800; }
.detail-not-found { min-height: 440px; padding: 100px 0; background: #fbfbf7; }
.detail-not-found > .detail-wrap > p:not(.detail-eyebrow) { margin: 18px 0 22px; color: var(--detail-muted); font-size: 13px; }
.detail-footer { color: white; background: #14271d; }
.detail-footer-inner { min-height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 20px; color: #c4cec0; font-size: 10px; }
@media (max-width: 760px) {
  .detail-wrap { width: min(100% - 36px, 560px); }
  .detail-nav { min-height: 68px; gap: 12px; }
  .detail-brand { font-size: 13px; }
  .detail-brand-mark { width: 32px; height: 32px; }
  .detail-nav-links { gap: 13px; font-size: 10px; }
  .detail-nav-cta { display: none; }
  .detail-grid, .detail-info-grid { grid-template-columns: 1fr; gap: 30px; }
  .detail-hero { padding-top: 22px; padding-bottom: 55px; }
  .detail-image-wrap { min-height: 320px; }
  .detail-info-section { padding: 55px 0 65px; }
}
@media (max-width: 440px) {
  .detail-nav-links { gap: 10px; }
  .detail-nav-links a { font-size: 9px; }
  .detail-footer-inner { align-items: flex-start; flex-direction: column; justify-content: center; gap: 10px; padding-top: 18px; padding-bottom: 18px; }
}
</style>
