<script setup>
definePageMeta({ middleware: 'home' })

useHead({
  title: 'SURHUM AGRO | Growing Agriculture',
  meta: [
    {
      name: 'description',
      content: 'Agricultural inputs, equipment and practical support for farmers in Lusaka and across Zambia.'
    }
  ]
})

const categories = [
  { name: 'Seeds & planting', detail: 'Start strong with quality seed.', icon: '🌱' },
  { name: 'Fertiliser & soil', detail: 'Feed your soil for better growth.', icon: '🌾' },
  { name: 'Crop protection', detail: 'Help protect your growing crops.', icon: '🛡️' },
  { name: 'Farm equipment', detail: 'Tools and machinery for your farm.', icon: '🚜' },
  { name: 'Irrigation', detail: 'Make every drop go further.', icon: '💧' },
  { name: 'Animal & fish feed', detail: 'Support healthy livestock and fish.', icon: '🐟' }
]

const highlights = [
  { title: 'Products for every season', text: 'Find essential farm inputs and equipment in one place.' },
  { title: 'Local, dependable support', text: 'Talk to a team that understands the needs of Zambian farmers.' },
  { title: 'Built around your farm', text: 'Explore practical options for smallholders and growing businesses.' }
]
</script>

<template>
  <main>
    <div class="topline">
      <div class="wrap topline-inner">
        <span>Growing agriculture, creating opportunities.</span>
        <a href="tel:+260963445484">Call us: +260 963 445 484</a>
      </div>
    </div>

    <header class="site-header">
      <nav class="wrap nav" aria-label="Main navigation">
        <NuxtLink to="/" class="brand" aria-label="SURHUM AGRO home">
          <SiteBrandMark class="brand-mark" />
          <span>SURHUM <b>AGRO</b><small>FARMING THE FUTURE</small></span>
        </NuxtLink>
        <div class="nav-links">
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/products">Products</NuxtLink>
          <NuxtLink to="/about">About us</NuxtLink>
          <NuxtLink to="/#contact">Contact</NuxtLink>
        </div>
        <div class="nav-actions" aria-label="Account and contact">
          <NuxtLink class="nav-cta nav-contact" to="/#contact">Talk to our team <span aria-hidden="true">↗</span></NuxtLink>
          <NuxtLink class="nav-cta" to="/login">Log in <span aria-hidden="true">↗</span></NuxtLink>
          <NuxtLink class="nav-cta nav-signin" to="/signin">Create an account <span aria-hidden="true">↗</span></NuxtLink>
        </div>
      </nav>
    </header>

    <section id="home" class="hero">
      <div class="hero-photo" role="img" aria-label="Golden fields ready for harvest"></div>
      <div class="hero-shade"></div>
      <div class="wrap hero-content">
        <p class="eyebrow"><span></span> YOUR PARTNER IN AGRICULTURE</p>
        <h1>Good things grow<br>with the <em>right support.</em></h1>
        <p class="hero-copy">From quality farm inputs to equipment and practical advice, we help Zambian farmers move their ambitions forward.</p>
        <div class="hero-actions">
          <NuxtLink class="button button-green" to="/products">Explore our products <span>→</span></NuxtLink>
          <a class="button button-outline" href="#contact">Get in touch</a>
        </div>
        <div class="hero-note"><span class="note-icon">✳</span><span><b>Rooted in Lusaka</b><small>Supporting farms across Zambia</small></span></div>
      </div>
      <div class="hero-caption">BETTER INPUTS. STRONGER HARVESTS.</div>
    </section>

    <section class="intro wrap">
      <div><p class="eyebrow eyebrow-dark">A PARTNER THAT GROWS WITH YOU</p><h2>Everything your farm needs<br>to <em>grow forward.</em></h2></div>
      <p class="intro-copy">Whether you are planting your first field or growing an established operation, SURHUM AGRO brings useful products and dependable support closer to you.</p>
    </section>

    <section id="products" class="products-section">
      <div class="wrap">
        <div class="section-heading">
          <div><p class="eyebrow eyebrow-dark">OUR PRODUCT RANGE</p><h2>Good foundations<br>for every <em>harvest.</em></h2></div>
          <NuxtLink to="/products" class="text-link">Ask about availability <span>↗</span></NuxtLink>
        </div>
        <div class="category-grid">
          <NuxtLink v-for="(category, index) in categories" :key="category.name" to="/products" class="category-card">
            <span class="category-number">0{{ index + 1 }}</span>
            <span class="category-icon" aria-hidden="true">{{ category.icon }}</span>
            <h3>{{ category.name }}</h3>
            <p>{{ category.detail }}</p>
            <span class="card-arrow" aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="story-section">
      <div class="wrap story-grid">
        <div class="story-image" role="img" aria-label="Farmer tending a thriving green crop"><span>GROWING TOGETHER, EVERY SEASON</span></div>
        <div class="story-copy">
          <p class="eyebrow eyebrow-dark">A LOCAL PARTNER YOU CAN COUNT ON</p>
          <h2>Invested in the<br>future of <em>Zambian farming.</em></h2>
          <p>SURHUM Agro &amp; General Dealers is based in Lusaka, serving farmers and agricultural businesses with products and practical solutions for the work they do every day.</p>
          <ul><li>Useful products for real farming needs</li><li>Friendly, reliable customer support</li><li>A commitment to local agriculture</li></ul>
          <NuxtLink to="/about" class="text-link">More about SURHUM AGRO <span>→</span></NuxtLink>
        </div>
      </div>
    </section>

    <section class="highlights-section">
      <div class="wrap highlights-grid">
        <div v-for="(item, index) in highlights" :key="item.title" class="highlight">
          <span class="highlight-index">0{{ index + 1 }} / 03</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </div>
      </div>
    </section>

    <section id="contact" class="contact-section">
      <div class="wrap contact-inner">
        <div><p class="eyebrow">LET'S GROW SOMETHING GOOD</p><h2>Ready to get<br><em>growing?</em></h2></div>
        <div class="contact-details"><p>Tell us what your farm needs. We’re here to help you find the right way forward.</p><a class="button button-light" href="mailto:humblemk40@gmail.com">Contact our team <span>↗</span></a><div class="contact-meta"><a href="tel:+260963445484">+260 963 445 484</a><span>Lusaka, Zambia</span></div></div>
      </div>
    </section>

    <footer class="footer">
      <div class="wrap footer-main">
        <NuxtLink to="/" class="brand brand-footer"><SiteBrandMark class="brand-mark" /><span>SURHUM <b>AGRO</b><small>FARMING THE FUTURE</small></span></NuxtLink>
        <p>Growing agriculture,<br>creating opportunities.</p>
        <div class="footer-links"><NuxtLink to="/products">Products</NuxtLink><NuxtLink to="/about">About us</NuxtLink><NuxtLink to="/#contact">Contact</NuxtLink></div>
      </div>
      <div class="wrap footer-bottom"><span>© {{ new Date().getFullYear() }} SURHUM AGRO</span><span>Rooted in Zambia. Growing together.</span></div>
    </footer>
  </main>
</template>

<style>
:root { --forest: #173d2c; --leaf: #83a94b; --lime: #c5df73; --cream: #f5f4ed; --ink: #202a21; --muted: #72796d; }
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; color: var(--ink); font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
a { color: inherit; text-decoration: none; }
.wrap { width: min(1160px, calc(100% - 48px)); margin: 0 auto; }
.topline { background: var(--forest); color: #d9e1d1; font-size: 11px; letter-spacing: .04em; }
.topline-inner { min-height: 35px; display: flex; align-items: center; justify-content: space-between; }
.topline a { color: white; }
.site-header { position: sticky; top: 0; z-index: 10; background: #fff; }
.nav { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.brand { display: inline-flex; align-items: center; gap: 10px; color: var(--forest); font-size: 16px; font-weight: 850; letter-spacing: -.04em; line-height: 1; }
.brand b { color: var(--leaf); }
.brand small { display: block; margin-top: 6px; color: #878e7f; font-size: 8px; letter-spacing: .19em; font-weight: 650; }
.brand-mark { width: 37px; height: 37px; display: grid; place-items: center; border: 1px solid var(--leaf); border-radius: 50%; font-family: Georgia, serif; font-size: 21px; font-weight: 500; }
.nav-links { display: flex; align-items: center; gap: 30px; color: #555e53; font-size: 12px; font-weight: 600; }
.nav-actions { display: flex; align-items: center; gap: 18px; }
.nav-links a:hover, .footer a:hover { color: var(--leaf); }
.nav-cta { color: var(--forest); border-bottom: 1px solid var(--leaf); padding: 10px 0; font-size: 12px; font-weight: 700; }
.nav-cta span { margin-left: 8px; color: var(--leaf); }
.hero { position: relative; min-height: 590px; display: flex; align-items: center; overflow: hidden; color: white; background: #25392b; }
.hero-photo, .hero-shade { position: absolute; inset: 0; }
.hero-photo { background: url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85') center 53% / cover; transform: scale(1.01); }
.hero-shade { background: linear-gradient(90deg, rgba(15, 37, 25, .9) 0%, rgba(18, 39, 26, .72) 47%, rgba(18, 39, 26, .08) 100%); }
.hero-content { position: relative; z-index: 1; padding-top: 50px; padding-bottom: 70px; }
.eyebrow { margin: 0 0 20px; color: var(--lime); font-size: 10px; font-weight: 750; letter-spacing: .19em; }
.eyebrow span { display: inline-block; width: 24px; height: 1px; margin: 0 10px 3px 0; background: currentColor; }
h1, h2, h3, p { margin-top: 0; }
h1, h2 { font-family: Georgia, "Times New Roman", serif; font-weight: 500; letter-spacing: -.045em; }
.hero h1 { max-width: 710px; margin-bottom: 22px; font-size: clamp(48px, 6.2vw, 78px); line-height: .99; }
h1 em, h2 em { color: var(--lime); font-weight: 400; }
.hero-copy { max-width: 450px; margin-bottom: 28px; color: #e0e5dc; font-size: 14px; line-height: 1.8; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.button { min-height: 47px; display: inline-flex; align-items: center; justify-content: center; gap: 25px; padding: 0 19px; font-size: 11px; font-weight: 750; transition: transform .2s, background .2s; }
.button:hover { transform: translateY(-2px); }
.button-green { color: #172b1b; background: var(--lime); }
.button-outline { border: 1px solid rgba(255,255,255,.65); color: white; }
.hero-note { display: flex; align-items: center; gap: 12px; margin-top: 55px; }
.note-icon { width: 31px; height: 31px; display: grid; place-items: center; border: 1px solid rgba(255,255,255,.5); border-radius: 50%; color: var(--lime); }
.hero-note b, .hero-note small { display: block; }
.hero-note b { font-size: 11px; }
.hero-note small { margin-top: 4px; color: #d2d9ce; font-size: 10px; }
.hero-caption { position: absolute; right: max(24px, calc((100vw - 1160px) / 2)); bottom: 25px; color: rgba(255,255,255,.75); font-size: 8px; letter-spacing: .2em; writing-mode: vertical-rl; }
.intro { display: grid; grid-template-columns: 1.15fr .85fr; align-items: end; gap: 80px; padding-top: 100px; padding-bottom: 87px; }
.eyebrow-dark { color: #6c8a43; }
h2 { margin-bottom: 0; color: var(--forest); font-size: clamp(36px, 4.3vw, 54px); line-height: 1.05; }
h2 em { color: #779647; }
.intro-copy { max-width: 390px; margin-bottom: 4px; color: var(--muted); font-size: 14px; line-height: 1.85; }
.products-section { padding: 82px 0 100px; background: var(--cream); }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 30px; margin-bottom: 40px; }
.section-heading .eyebrow { margin-bottom: 15px; }
.text-link { display: inline-flex; align-items: center; gap: 14px; padding-bottom: 7px; border-bottom: 1px solid #97a980; color: var(--forest); font-size: 11px; font-weight: 750; }
.text-link span { color: #789648; font-size: 16px; }
.category-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: #d9ddcf; border: 1px solid #d9ddcf; }
.category-card { position: relative; min-height: 200px; padding: 26px 27px; background: #fbfbf7; transition: background .2s, color .2s; }
.category-card:hover { color: white; background: var(--forest); }
.category-number { position: absolute; top: 25px; right: 27px; color: #9aa18f; font-size: 9px; letter-spacing: .1em; }
.category-icon { display: grid; width: 39px; height: 39px; place-items: center; margin-bottom: 24px; border-radius: 50%; background: #edf0e5; font-size: 19px; }
.category-card h3 { margin-bottom: 7px; color: var(--forest); font-family: Georgia, serif; font-size: 19px; font-weight: 500; }
.category-card p { margin-bottom: 0; color: #7c8277; font-size: 11px; }
.category-card:hover h3, .category-card:hover p, .category-card:hover .category-number { color: white; }
.category-card:hover .category-icon { background: rgba(255,255,255,.14); }
.card-arrow { position: absolute; right: 26px; bottom: 23px; color: #829b58; }
.story-section { padding: 105px 0; }
.story-grid { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 85px; }
.story-image { position: relative; min-height: 445px; background: url('https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1200&q=85') center / cover; }
.story-image span { position: absolute; right: -1px; bottom: 0; padding: 16px 20px; color: white; background: var(--forest); font-size: 8px; letter-spacing: .17em; }
.story-copy h2 { margin-bottom: 20px; }
.story-copy > p:not(.eyebrow) { margin-bottom: 20px; color: var(--muted); font-size: 13px; line-height: 1.85; }
.story-copy ul { display: grid; gap: 11px; margin: 0 0 25px; padding: 0; list-style: none; color: #505c4e; font-size: 11px; }
.story-copy li::before { content: '✓'; margin-right: 10px; color: #789648; font-weight: 800; }
.highlights-section { padding: 54px 0; background: #eff1e8; }
.highlights-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
.highlight { padding: 8px 36px; border-right: 1px solid #d4dacb; }
.highlight:first-child { padding-left: 0; }
.highlight:last-child { border: 0; }
.highlight-index { color: #7d9654; font-size: 9px; letter-spacing: .12em; }
.highlight h3 { margin: 17px 0 8px; color: var(--forest); font-family: Georgia, serif; font-size: 18px; font-weight: 500; }
.highlight p { max-width: 270px; margin-bottom: 0; color: var(--muted); font-size: 11px; line-height: 1.7; }
.contact-section { padding: 77px 0; color: white; background: var(--forest); }
.contact-inner { display: grid; grid-template-columns: 1fr .7fr; align-items: end; gap: 70px; }
.contact-section h2 { color: white; font-size: clamp(44px, 5vw, 66px); }
.contact-details > p { max-width: 350px; margin-bottom: 20px; color: #d1dbcc; font-size: 13px; line-height: 1.8; }
.button-light { color: var(--forest); background: var(--lime); }
.contact-meta { display: flex; gap: 20px; margin-top: 24px; color: #d1dbcc; font-size: 10px; }
.footer { color: white; background: #14271d; }
.footer-main { display: flex; align-items: center; justify-content: space-between; gap: 30px; padding-top: 41px; padding-bottom: 35px; }
.brand-footer { color: white; }
.brand-footer small { color: #a3ad9d; }
.footer-main > p { margin: 0; color: #aeb8aa; font-family: Georgia, serif; font-size: 16px; line-height: 1.5; }
.footer-links { display: flex; gap: 25px; color: #d1dbcc; font-size: 11px; }
.footer-bottom { display: flex; justify-content: space-between; padding-top: 17px; padding-bottom: 20px; border-top: 1px solid rgba(255,255,255,.13); color: #9ca99a; font-size: 9px; letter-spacing: .05em; }
@media (max-width: 760px) {
  .wrap { width: min(100% - 36px, 560px); }
  .topline-inner { min-height: 32px; font-size: 9px; }
  .nav { min-height: 68px; flex-wrap: wrap; justify-content: space-between; gap: 0 12px; padding-top: 12px; padding-bottom: 10px; }
  .brand { font-size: 13px; }
  .brand-mark { width: 32px; height: 32px; }
  .nav-actions { order: 3; width: 100%; justify-content: space-between; gap: 10px; padding-top: 10px; }
  .nav-links { order: 4; width: 100%; justify-content: space-between; gap: 10px; padding-top: 10px; font-size: 10px; }
  .nav-links a:nth-child(3) { display: inline; }
  .nav-cta { padding: 7px 0; font-size: 10px; }
  .nav-contact, .nav-signin { display: inline-flex; }
  .hero { min-height: 560px; }
  .hero-shade { background: linear-gradient(90deg, rgba(15,37,25,.88), rgba(18,39,26,.46)); }
  .hero h1 { font-size: clamp(47px, 12vw, 66px); }
  .hero-copy { font-size: 13px; }
  .hero-caption { display: none; }
  .intro { grid-template-columns: 1fr; gap: 22px; padding-top: 68px; padding-bottom: 62px; }
  .intro-copy { max-width: 520px; }
  .products-section { padding: 65px 0; }
  .section-heading { align-items: start; flex-direction: column; margin-bottom: 28px; }
  .category-grid { grid-template-columns: repeat(2, 1fr); }
  .category-card { min-height: 182px; padding: 20px; }
  .category-number { top: 19px; right: 19px; }
  .category-card h3 { font-size: 16px; }
  .story-section { padding: 68px 0; }
  .story-grid { grid-template-columns: 1fr; gap: 35px; }
  .story-image { min-height: 330px; }
  .highlights-grid { grid-template-columns: 1fr; }
  .highlight, .highlight:first-child { padding: 19px 0; border-right: 0; border-bottom: 1px solid #d4dacb; }
  .highlight:last-child { border-bottom: 0; }
  .highlight h3 { margin-top: 10px; }
  .contact-inner { grid-template-columns: 1fr; gap: 28px; }
  .footer-main { align-items: flex-start; flex-wrap: wrap; }
  .footer-main > p { display: none; }
  .footer-links { gap: 16px; }
}
@media (max-width: 420px) {
  .topline-inner span { max-width: 190px; }
  .nav-links { gap: 10px; }
  .nav-links a { font-size: 9px; }
  .nav-actions { gap: 9px; }
  .nav-cta { font-size: 9px; }
  .category-card { min-height: 180px; padding: 17px; }
  .category-card p { max-width: 140px; line-height: 1.5; }
  .footer-links { width: 100%; }
  .footer-bottom { gap: 12px; font-size: 8px; }
}
</style>
