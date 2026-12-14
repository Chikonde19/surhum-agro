<script setup>
useHead({
  title: 'About Us | SURHUM AGRO',
  meta: [
    {
      name: 'description',
      content: 'Learn about SURHUM Agro & General Dealers, a Lusaka based agricultural partner serving farmers and agribusinesses in Zambia.'
    }
  ]
})

const values = [
  {
    number: '01',
    title: 'Farmer focused',
    description: 'We listen to farmers and work to make useful agricultural products easier to find.'
  },
  {
    number: '02',
    title: 'Practical support',
    description: 'We aim to make each customer interaction helpful, clear and grounded in real farm needs.'
  },
  {
    number: '03',
    title: 'Growing together',
    description: 'We believe stronger farms and agricultural businesses contribute to stronger communities.'
  }
]
</script>

<template>
  <main class="about-page">
    <header class="about-nav">
      <nav class="about-wrap nav-inner" aria-label="Main navigation">
        <NuxtLink to="/" class="about-brand"><SiteBrandMark class="brand-mark" /><span>SURHUM <b>AGRO</b><small>FARMING THE FUTURE</small></span></NuxtLink>
        <div class="nav-links">
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/products">Products</NuxtLink>
          <NuxtLink to="/about" aria-current="page">About us</NuxtLink>
          <NuxtLink to="/products#product-contact">Contact</NuxtLink>
        </div>
        <NuxtLink to="/products#product-contact" class="about-cta">Talk to our team <span>↗</span></NuxtLink>
      </nav>
    </header>

    <section class="about-hero">
      <div class="about-hero-image" role="img" aria-label="Agricultural fields in Zambia"></div>
      <div class="about-hero-shade"></div>
      <div class="about-wrap about-hero-content">
        <p class="about-eyebrow"><span></span> ABOUT SURHUM AGRO</p>
        <h1>Rooted in agriculture.<br><em>Growing together.</em></h1>
        <p>We are a Lusaka based agricultural business helping farmers and agribusinesses find products and practical support for the work they do.</p>
      </div>
    </section>

    <section class="about-intro about-wrap">
      <div>
        <p class="about-eyebrow dark">WHO WE ARE</p>
        <h2>A local partner for<br><em>the people who grow.</em></h2>
      </div>
      <div class="intro-text">
        <p>SURHUM Agro &amp; General Dealers is an agricultural business based in Lusaka, Zambia. We serve farmers and agricultural businesses looking for dependable access to agricultural inputs, farm equipment and related supplies.</p>
        <p>Farming takes knowledge, effort and the right resources at the right time. Our goal is to make it easier for customers to explore useful products and get in touch with a team that cares about agriculture.</p>
      </div>
    </section>

    <section class="about-purpose">
      <div class="about-wrap purpose-grid">
        <div class="purpose-image" role="img" aria-label="Green crops growing in a field"><span>SUPPORTING ZAMBIAN AGRICULTURE</span></div>
        <div class="purpose-copy">
          <p class="about-eyebrow dark">OUR PURPOSE</p>
          <h2>Helping farms<br>move <em>forward.</em></h2>
          <p>We want to be a trusted source of agricultural products and support for the people building Zambia’s farms and food systems.</p>
          <p>From seeds and soil nutrition to irrigation, crop protection, machinery, animal feeds and aquaculture supplies, we are working to bring a broad range of farming needs together.</p>
          <NuxtLink to="/products" class="about-text-link">Explore our product range <span>→</span></NuxtLink>
        </div>
      </div>
    </section>

    <section class="values-section">
      <div class="about-wrap">
        <div class="values-heading">
          <div><p class="about-eyebrow dark">WHAT GUIDES US</p><h2>How we work,<br><em>every day.</em></h2></div>
          <p>We’re building our business around straightforward values and a genuine commitment to the agricultural community.</p>
        </div>
        <div class="values-grid">
          <article v-for="value in values" :key="value.number" class="value-card">
            <span>{{ value.number }}</span>
            <h3>{{ value.title }}</h3>
            <p>{{ value.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="about-contact">
      <div class="about-wrap contact-grid">
        <div><p class="about-eyebrow">LET'S GROW SOMETHING GOOD</p><h2>Let’s talk<br><em>about your farm.</em></h2></div>
        <div><p>Whether you’re looking for a product or want to learn more about SURHUM AGRO, our team would be glad to hear from you.</p><a class="contact-button" href="mailto:humblemk40@gmail.com">humblemk40@gmail.com <span>↗</span></a><a class="phone-link" href="tel:+260963445484">+260 963 445 484</a></div>
      </div>
    </section>

    <footer class="about-footer">
      <div class="about-wrap footer-inner">
        <NuxtLink to="/" class="about-brand footer-brand"><SiteBrandMark class="brand-mark" /><span>SURHUM <b>AGRO</b><small>FARMING THE FUTURE</small></span></NuxtLink>
        <span>Growing agriculture, creating opportunities.</span>
        <NuxtLink to="/">Back to home ↑</NuxtLink>
      </div>
      <div class="about-wrap copyright">© {{ new Date().getFullYear() }} SURHUM AGRO · Lusaka, Zambia</div>
    </footer>
  </main>
</template>

<style>
.about-page { --about-forest: #173d2c; --about-leaf: #83a94b; --about-lime: #c5df73; --about-cream: #f5f4ed; --about-ink: #202a21; --about-muted: #72796d; color: var(--about-ink); font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
.about-wrap { width: min(1160px, calc(100% - 48px)); margin: 0 auto; }
.about-page a { color: inherit; text-decoration: none; }
.about-nav { position: sticky; top: 0; z-index: 10; background: #fff; }
.nav-inner { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.about-brand { display: inline-flex; align-items: center; gap: 10px; color: var(--about-forest) !important; font-size: 16px; font-weight: 850; letter-spacing: -.04em; line-height: 1; }
.about-brand b { color: var(--about-leaf); }
.about-brand small { display: block; margin-top: 6px; color: #878e7f; font-size: 8px; letter-spacing: .19em; font-weight: 650; }
.brand-mark { width: 37px; height: 37px; display: grid; place-items: center; border: 1px solid var(--about-leaf); border-radius: 50%; font-family: Georgia, serif; font-size: 21px; font-weight: 500; }
.nav-links { display: flex; align-items: center; gap: 30px; color: #555e53; font-size: 12px; font-weight: 600; }
.nav-links a:hover, .about-footer a:hover { color: var(--about-leaf); }
.about-cta { padding: 10px 0; border-bottom: 1px solid var(--about-leaf); color: var(--about-forest) !important; font-size: 12px; font-weight: 700; }
.about-cta span { margin-left: 8px; color: var(--about-leaf); }
.about-hero { position: relative; min-height: 390px; display: flex; align-items: center; overflow: hidden; color: white; background: #263e2d; }
.about-hero-image, .about-hero-shade { position: absolute; inset: 0; }
.about-hero-image { background: url('https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2200&q=85') center 54% / cover; }
.about-hero-shade { background: linear-gradient(90deg, rgba(15,37,25,.88), rgba(18,39,26,.53) 68%, rgba(18,39,26,.18)); }
.about-hero-content { position: relative; z-index: 1; padding-top: 55px; padding-bottom: 60px; }
.about-eyebrow { margin: 0 0 18px; color: var(--about-lime); font-size: 10px; font-weight: 750; letter-spacing: .19em; }
.about-eyebrow span { display: inline-block; width: 24px; height: 1px; margin: 0 10px 3px 0; background: currentColor; }
.about-eyebrow.dark { color: #6c8a43; }
.about-page h1, .about-page h2 { font-family: Georgia, "Times New Roman", serif; font-weight: 500; letter-spacing: -.045em; }
.about-page h1 { max-width: 800px; margin: 0 0 17px; color: white; font-size: clamp(46px, 6vw, 72px); line-height: 1; }
.about-page h1 em, .about-page h2 em { color: var(--about-lime); font-weight: 400; }
.about-hero-content > p:last-child { max-width: 500px; margin: 0; color: #e0e5dc; font-size: 14px; line-height: 1.8; }
.about-intro { display: grid; grid-template-columns: 1fr 1fr; gap: 90px; padding-top: 90px; padding-bottom: 90px; }
.about-page h2 { margin: 0; color: var(--about-forest); font-size: clamp(36px, 4.3vw, 52px); line-height: 1.05; }
.about-page h2 em { color: #779647; }
.intro-text p, .purpose-copy > p:not(.about-eyebrow), .values-heading > p, .contact-grid > div > p:not(.about-eyebrow) { color: var(--about-muted); font-size: 13px; line-height: 1.9; }
.intro-text p:first-child { margin-top: 4px; }
.intro-text p:last-child, .purpose-copy > p:nth-last-of-type(1) { margin-bottom: 0; }
.about-purpose { padding: 84px 0; background: var(--about-cream); }
.purpose-grid { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 80px; }
.purpose-image { position: relative; min-height: 420px; background: url('https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1200&q=85') center / cover; }
.purpose-image span { position: absolute; right: 0; bottom: 0; padding: 15px 18px; color: white; background: var(--about-forest); font-size: 8px; letter-spacing: .16em; }
.purpose-copy h2 { margin-bottom: 18px; }
.purpose-copy > p:not(.about-eyebrow) { margin-bottom: 15px; }
.about-text-link { display: inline-flex; gap: 14px; margin-top: 24px; padding-bottom: 7px; border-bottom: 1px solid #97a980; color: var(--about-forest) !important; font-size: 11px; font-weight: 750; }
.about-text-link span { color: var(--about-leaf); font-size: 16px; }
.values-section { padding: 90px 0; }
.values-heading { display: flex; align-items: end; justify-content: space-between; gap: 35px; margin-bottom: 38px; }
.values-heading > p { max-width: 360px; margin-bottom: 4px; }
.values-grid { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid #d9ddcf; }
.value-card { min-height: 200px; padding: 27px; border-right: 1px solid #d9ddcf; }
.value-card:last-child { border-right: 0; }
.value-card > span { color: #7d9654; font-size: 9px; letter-spacing: .12em; }
.value-card h3 { margin: 26px 0 9px; color: var(--about-forest); font-family: Georgia, serif; font-size: 20px; font-weight: 500; }
.value-card p { max-width: 270px; margin: 0; color: var(--about-muted); font-size: 11px; line-height: 1.75; }
.about-contact { padding: 72px 0; color: white; background: var(--about-forest); }
.contact-grid { display: grid; grid-template-columns: 1fr .7fr; align-items: end; gap: 65px; }
.about-contact h2 { color: white; font-size: clamp(44px, 5vw, 62px); }
.about-contact h2 em { color: var(--about-lime); }
.contact-grid > div > p:not(.about-eyebrow) { max-width: 370px; margin-bottom: 18px; color: #d1dbcc; }
.contact-button { display: flex; width: fit-content; gap: 24px; padding: 14px 17px; color: var(--about-forest) !important; background: var(--about-lime); font-size: 11px; font-weight: 750; }
.phone-link { display: block; margin-top: 18px; color: #d1dbcc !important; font-size: 11px; }
.about-footer { color: white; background: #14271d; }
.footer-inner { min-height: 94px; display: flex; align-items: center; justify-content: space-between; gap: 25px; }
.footer-brand { color: white !important; }
.footer-brand small { color: #a3ad9d; }
.footer-inner > span, .footer-inner > a:last-child { color: #c4cec0; font-size: 10px; }
.copyright { padding: 16px 0 19px; border-top: 1px solid rgba(255,255,255,.13); color: #9ca99a; font-size: 9px; letter-spacing: .05em; }
@media (max-width: 760px) {
  .about-wrap { width: min(100% - 36px, 560px); }
  .nav-inner { min-height: 68px; gap: 12px; }
  .about-brand { font-size: 13px; }
  .brand-mark { width: 32px; height: 32px; }
  .nav-links { gap: 13px; font-size: 10px; }
  .nav-links a:nth-child(3) { display: none; }
  .about-cta { display: none; }
  .about-hero { min-height: 360px; }
  .about-intro, .purpose-grid, .contact-grid { grid-template-columns: 1fr; gap: 28px; }
  .about-intro { padding-top: 65px; padding-bottom: 65px; }
  .purpose-grid { gap: 35px; }
  .about-purpose, .values-section { padding: 65px 0; }
  .purpose-image { min-height: 330px; }
  .values-heading { align-items: start; flex-direction: column; gap: 18px; }
  .values-heading > p { margin-bottom: 0; }
  .values-grid { grid-template-columns: 1fr; }
  .value-card { min-height: 0; padding: 23px; border-right: 0; border-bottom: 1px solid #d9ddcf; }
  .value-card:last-child { border-bottom: 0; }
  .value-card h3 { margin-top: 15px; }
  .contact-grid { gap: 28px; }
  .footer-inner { min-height: 0; align-items: flex-start; flex-wrap: wrap; padding-top: 28px; padding-bottom: 24px; }
  .footer-inner > span { display: none; }
}
@media (max-width: 420px) {
  .nav-links { gap: 10px; }
  .nav-links a { font-size: 9px; }
  .footer-inner > a:last-child { margin-left: auto; }
}
</style>
