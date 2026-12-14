<script setup>
import { defaultProducts } from '../../utils/catalog'

useHead({
  title: 'Agricultural Products | SURHUM AGRO',
  meta: [
    {
      name: 'description',
      content: 'Explore fertiliser, water pumps, drip irrigation pipes, insecticides and pesticides from SURHUM AGRO in Lusaka, Zambia.'
    }
  ]
})

const { data: products } = await useFetch('/api/products', {
  default: () => defaultProducts
})
const enquiryLink = (name) => `mailto:humblemk40@gmail.com?subject=${encodeURIComponent(`Product enquiry: ${name}`)}`
</script>

<template>
  <main class="products-page">
    <div class="products-topline">
      <div class="products-wrap top-inner">
        <span>Growing agriculture, creating opportunities.</span>
        <a href="tel:+260963445484">Call us: +260 963 445 484</a>
      </div>
    </div>

    <header class="products-header">
      <nav class="products-wrap products-nav" aria-label="Main navigation">
        <NuxtLink to="/" class="products-brand" aria-label="SURHUM AGRO home">
          <SiteBrandMark class="products-brand-mark" />
          <span>SURHUM <b>AGRO</b><small>FARMING THE FUTURE</small></span>
        </NuxtLink>
        <div class="products-nav-links">
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/products" aria-current="page">Products</NuxtLink>
          <NuxtLink to="/about">About us</NuxtLink>
          <a href="#product-contact">Contact</a>
        </div>
        <a class="products-nav-cta" href="#product-contact">Ask about products <span>↗</span></a>
      </nav>
    </header>

    <section class="products-hero">
      <div class="products-hero-photo" role="img" aria-label="Sunlight over a green agricultural field"></div>
      <div class="products-hero-shade"></div>
      <div class="products-wrap products-hero-content">
        <p class="products-eyebrow"><span></span> PRODUCTS FOR YOUR FARM</p>
        <h1>Good tools for<br><em>growing well.</em></h1>
        <p>Explore our range of agricultural products, from crop nutrition and protection to water pumps and drip irrigation supplies.</p>
        <a class="products-button products-button-green" href="#our-products">Browse products <span>↓</span></a>
      </div>
    </section>

    <section id="our-products" class="products-list-section">
      <div class="products-wrap">
        <div class="products-section-heading">
          <div>
            <p class="products-eyebrow dark">OUR CURRENT RANGE</p>
            <h2>Farm essentials,<br><em>all in one place.</em></h2>
          </div>
          <p class="products-section-intro">Availability and specifications can change. Contact us to confirm current stock, sizes and options before you order.</p>
        </div>

        <div class="product-grid">
          <article v-for="product in products" :key="product.number" class="product-card">
            <div class="product-image-wrap">
              <img :src="product.image" :alt="product.imageAlt" loading="lazy">
              <span class="product-number">{{ product.number }}</span>
              <span class="product-icon" aria-hidden="true">{{ product.icon }}</span>
            </div>
            <div class="product-card-content">
              <p class="product-category">{{ product.category }}</p>
              <h3>{{ product.name }}</h3>
              <p v-if="product.price != null" class="mt-2 text-sm font-bold text-[#47733b]">{{ new Intl.NumberFormat('en-ZM', { style: 'currency', currency: 'ZMW' }).format(product.price) }}</p>
              <p class="product-description">{{ product.description }}</p>
              <div class="product-card-actions">
                <NuxtLink class="product-enquiry" :to="`/products/${product.id}`">View product details <span>→</span></NuxtLink>
                <a class="product-enquiry secondary" :href="enquiryLink(product.name)">Enquire by email <span>↗</span></a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="product-help">
      <div class="products-wrap help-inner">
        <div><p class="products-eyebrow">NEED HELP CHOOSING?</p><h2>Tell us what<br>your farm needs.</h2></div>
        <div class="help-copy">
          <p>Get in touch with SURHUM AGRO to ask about product availability, sizes and options for your farm.</p>
          <a class="products-button products-button-light" href="mailto:humblemk40@gmail.com">Contact our team <span>↗</span></a>
          <div class="help-details"><a href="tel:+260963445484">+260 963 445 484</a><span>Lusaka, Zambia</span></div>
        </div>
      </div>
    </section>

    <footer id="product-contact" class="products-footer">
      <div class="products-wrap products-footer-main">
        <NuxtLink to="/" class="products-brand footer-brand"><SiteBrandMark class="products-brand-mark" /><span>SURHUM <b>AGRO</b><small>FARMING THE FUTURE</small></span></NuxtLink>
        <p>Growing agriculture,<br>creating opportunities.</p>
        <div class="products-footer-links"><NuxtLink to="/">Home</NuxtLink><NuxtLink to="/about">About us</NuxtLink><a href="mailto:humblemk40@gmail.com">Email us</a></div>
      </div>
      <div class="products-wrap products-footer-bottom"><span>© {{ new Date().getFullYear() }} SURHUM AGRO</span><span>Rooted in Zambia. Growing together.</span></div>
    </footer>
  </main>
</template>

<style>
.products-page { --product-forest: #173d2c; --product-leaf: #83a94b; --product-lime: #c5df73; --product-cream: #f5f4ed; --product-muted: #72796d; color: #202a21; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
.products-page * { box-sizing: border-box; }
.products-wrap { width: min(1160px, calc(100% - 48px)); margin: 0 auto; }
.products-page a { color: inherit; text-decoration: none; }
.products-topline { background: var(--product-forest); color: #d9e1d1; font-size: 11px; letter-spacing: .04em; }
.top-inner { min-height: 35px; display: flex; align-items: center; justify-content: space-between; }
.products-topline a { color: white; }
.products-header { position: sticky; top: 0; z-index: 10; background: white; }
.products-nav { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.products-brand { display: inline-flex; align-items: center; gap: 10px; color: var(--product-forest) !important; font-size: 16px; font-weight: 850; letter-spacing: -.04em; line-height: 1; }
.products-brand b { color: var(--product-leaf); }
.products-brand small { display: block; margin-top: 6px; color: #878e7f; font-size: 8px; letter-spacing: .19em; font-weight: 650; }
.products-brand-mark { width: 37px; height: 37px; display: grid; place-items: center; border: 1px solid var(--product-leaf); border-radius: 50%; font-family: Georgia, serif; font-size: 21px; font-weight: 500; }
.products-nav-links { display: flex; align-items: center; gap: 30px; color: #555e53; font-size: 12px; font-weight: 600; }
.products-nav-links a:hover, .products-footer a:hover { color: var(--product-leaf); }
.products-nav-cta { padding: 10px 0; border-bottom: 1px solid var(--product-leaf); color: var(--product-forest) !important; font-size: 12px; font-weight: 700; }
.products-nav-cta span { margin-left: 8px; color: var(--product-leaf); }
.products-hero { position: relative; min-height: 430px; display: flex; align-items: center; overflow: hidden; color: white; background: #273b2e; }
.products-hero-photo, .products-hero-shade { position: absolute; inset: 0; }
.products-hero-photo { background: url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85') center 52% / cover; }
.products-hero-shade { background: linear-gradient(90deg, rgba(15,37,25,.9), rgba(18,39,26,.61) 55%, rgba(18,39,26,.14)); }
.products-hero-content { position: relative; z-index: 1; padding-top: 54px; padding-bottom: 58px; }
.products-eyebrow { margin: 0 0 18px; color: var(--product-lime); font-size: 10px; font-weight: 750; letter-spacing: .19em; }
.products-eyebrow span { display: inline-block; width: 24px; height: 1px; margin: 0 10px 3px 0; background: currentColor; }
.products-eyebrow.dark { color: #6c8a43; }
.products-page h1, .products-page h2 { font-family: Georgia, "Times New Roman", serif; font-weight: 500; letter-spacing: -.045em; }
.products-page h1 { margin: 0 0 17px; color: white; font-size: clamp(48px, 6vw, 72px); line-height: .99; }
.products-page h1 em, .products-page h2 em { color: var(--product-lime); font-weight: 400; }
.products-hero-content > p:not(.products-eyebrow) { max-width: 480px; margin: 0 0 23px; color: #e0e5dc; font-size: 13px; line-height: 1.8; }
.products-button { min-height: 45px; display: inline-flex; align-items: center; justify-content: center; gap: 22px; padding: 0 17px; font-size: 11px; font-weight: 750; }
.products-button-green { color: #172b1b !important; background: var(--product-lime); }
.products-button-light { color: var(--product-forest) !important; background: var(--product-lime); }
.products-list-section { padding: 84px 0 100px; background: #fbfbf7; }
.products-section-heading { display: flex; align-items: end; justify-content: space-between; gap: 32px; margin-bottom: 40px; }
.products-page h2 { margin: 0; color: var(--product-forest); font-size: clamp(36px, 4.2vw, 52px); line-height: 1.05; }
.products-page h2 em { color: #779647; }
.products-section-intro { max-width: 350px; margin: 0 0 3px; color: var(--product-muted); font-size: 12px; line-height: 1.8; }
.product-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; }
.product-card { display: grid; grid-template-columns: .9fr 1.1fr; min-height: 260px; border: 1px solid #e1e4da; background: white; transition: box-shadow .2s, transform .2s; }
.product-card:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(23,61,44,.09); }
.product-image-wrap { position: relative; min-height: 260px; overflow: hidden; background: #e8ecdf; }
.product-image-wrap img { width: 100%; height: 100%; position: absolute; inset: 0; object-fit: cover; }
.product-number { position: absolute; top: 14px; left: 14px; padding: 7px 9px; color: white; background: rgba(23,61,44,.82); font-size: 9px; letter-spacing: .1em; }
.product-icon { position: absolute; right: 13px; bottom: 13px; width: 36px; height: 36px; display: grid; place-items: center; border-radius: 50%; background: white; font-size: 17px; }
.product-card-content { display: flex; align-items: flex-start; flex-direction: column; padding: 24px 22px 20px; }
.product-category { margin: 0 0 10px; color: #789648; font-size: 8px; font-weight: 750; letter-spacing: .15em; }
.product-card h3 { margin: 0 0 10px; color: var(--product-forest); font-family: Georgia, serif; font-size: 23px; font-weight: 500; line-height: 1.1; }
.product-description { margin: 0 0 18px; color: var(--product-muted); font-size: 11px; line-height: 1.7; }
.product-enquiry { display: inline-flex; align-items: center; gap: 12px; margin-top: auto; padding-bottom: 5px; border-bottom: 1px solid #aab99b; color: var(--product-forest) !important; font-size: 10px; font-weight: 750; }
.product-enquiry span { color: var(--product-leaf); font-size: 14px; }
.product-card-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: auto; }
.product-card-actions .product-enquiry { margin-top: 0; }
.product-card-actions .secondary { border-bottom-color: transparent; color: #778072 !important; font-weight: 600; }
.product-help { padding: 68px 0; color: white; background: var(--product-forest); }
.help-inner { display: grid; grid-template-columns: 1fr .7fr; align-items: end; gap: 65px; }
.product-help h2 { color: white; font-size: clamp(42px, 5vw, 60px); }
.product-help h2 em { color: var(--product-lime); }
.help-copy > p { max-width: 370px; margin: 0 0 18px; color: #d1dbcc; font-size: 12px; line-height: 1.8; }
.help-details { display: flex; gap: 20px; margin-top: 20px; color: #d1dbcc; font-size: 10px; }
.products-footer { color: white; background: #14271d; }
.products-footer-main { min-height: 100px; display: flex; align-items: center; justify-content: space-between; gap: 25px; }
.footer-brand { color: white !important; }
.footer-brand small { color: #a3ad9d; }
.products-footer-main > p { margin: 0; color: #aeb8aa; font-family: Georgia, serif; font-size: 15px; line-height: 1.5; }
.products-footer-links { display: flex; gap: 24px; color: #d1dbcc; font-size: 10px; }
.products-footer-bottom { display: flex; justify-content: space-between; padding-top: 16px; padding-bottom: 19px; border-top: 1px solid rgba(255,255,255,.13); color: #9ca99a; font-size: 9px; letter-spacing: .05em; }
@media (max-width: 850px) {
  .product-grid { grid-template-columns: 1fr; }
  .product-card { grid-template-columns: .8fr 1.2fr; }
}
@media (max-width: 700px) {
  .products-wrap { width: min(100% - 36px, 560px); }
  .products-nav { min-height: 68px; gap: 12px; }
  .products-brand { font-size: 13px; }
  .products-brand-mark { width: 32px; height: 32px; }
  .products-nav-links { gap: 12px; font-size: 10px; }
  .products-nav-links a:nth-child(3) { display: none; }
  .products-nav-cta { display: none; }
  .products-hero { min-height: 390px; }
  .products-list-section { padding: 65px 0; }
  .products-section-heading { align-items: start; flex-direction: column; gap: 18px; margin-bottom: 28px; }
  .product-card { grid-template-columns: .85fr 1.15fr; min-height: 235px; }
  .product-image-wrap { min-height: 235px; }
  .product-card-content { padding: 19px 16px 17px; }
  .product-card h3 { font-size: 20px; }
  .help-inner { grid-template-columns: 1fr; gap: 25px; }
  .products-footer-main { align-items: flex-start; flex-wrap: wrap; padding-top: 26px; padding-bottom: 24px; }
  .products-footer-main > p { display: none; }
}
@media (max-width: 460px) {
  .top-inner { min-height: 32px; font-size: 9px; }
  .products-nav-links { gap: 9px; }
  .products-nav-links a { font-size: 9px; }
  .product-card { grid-template-columns: 1fr; }
  .product-image-wrap { min-height: 210px; }
  .product-card-content { min-height: 205px; padding: 20px; }
  .products-footer-links { width: 100%; gap: 18px; }
  .products-footer-bottom { gap: 12px; font-size: 8px; }
}
</style>
