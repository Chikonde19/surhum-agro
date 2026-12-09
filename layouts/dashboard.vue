<script setup>
const route = useRoute()

const navItemClass = (path) => route.path === path
  ? 'flex items-center gap-3 rounded-lg bg-white/10 px-3 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/10'
  : 'flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white'
</script>

<template>
  <main class="min-h-screen bg-[#f5f6f1] text-[#203126] lg:flex">
    <aside class="hidden w-64 shrink-0 flex-col bg-[#173d2c] px-5 py-7 text-white lg:flex">
      <NuxtLink to="/" class="mb-12 inline-flex items-center gap-3" aria-label="SURHUM AGRO home">
        <span class="grid size-10 place-items-center rounded-full border border-lime-200/70 font-serif text-xl">S</span>
        <span class="text-sm font-extrabold tracking-tight">SURHUM <span class="text-lime-300">AGRO</span><small class="mt-1 block text-[8px] font-medium tracking-[0.22em] text-white/60">FARMING THE FUTURE</small></span>
      </NuxtLink>

      <p class="mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">Workspace</p>
      <nav class="space-y-1" aria-label="Dashboard navigation">
        <NuxtLink to="/dashboard/dash" :class="navItemClass('/dashboard/dash')" :aria-current="route.path === '/dashboard/dash' ? 'page' : undefined">
          <span class="text-base text-lime-200" aria-hidden="true">◫</span> Overview
        </NuxtLink>
        <NuxtLink to="/products" :class="navItemClass('/products')">
          <span class="text-base" aria-hidden="true">▦</span> Browse products
        </NuxtLink>
        <NuxtLink to="/dashboard/profile" :class="navItemClass('/dashboard/profile')" :aria-current="route.path === '/dashboard/profile' ? 'page' : undefined">
          <span class="text-base text-lime-200" aria-hidden="true">♙</span> My profile
        </NuxtLink>
        <a href="mailto:humblemk40@gmail.com" :class="navItemClass('')">
          <span class="text-base" aria-hidden="true">✉</span> Contact support
        </a>
      </nav>

      <div class="mt-auto rounded-xl border border-white/10 bg-white/[0.06] p-4">
        <span class="mb-3 grid size-9 place-items-center rounded-full bg-lime-200/10 text-lg text-lime-200" aria-hidden="true">✳</span>
        <p class="mb-1 text-xs font-semibold text-white">Here to help your farm grow</p>
        <p class="mb-3 text-[10px] leading-5 text-white/60">Questions about a product? Talk to our Lusaka team.</p>
        <a href="mailto:humblemk40@gmail.com" class="text-[10px] font-bold text-lime-200 hover:text-white">Contact our team ↗</a>
      </div>
      <NuxtLink to="/" class="mt-5 px-3 py-2 text-xs text-white/60 transition hover:text-white">← Back to website</NuxtLink>
    </aside>

    <div class="min-w-0 flex-1">
      <header class="flex h-[72px] items-center justify-between border-b border-[#e7eae2] bg-white px-5 sm:px-8 lg:px-10">
        <NuxtLink to="/" class="inline-flex items-center gap-2 text-sm font-extrabold tracking-tight text-[#173d2c] lg:hidden">
          <span class="grid size-9 place-items-center rounded-full border border-[#83a94b] font-serif text-lg">S</span>
          <span>SURHUM <span class="text-[#83a94b]">AGRO</span></span>
        </NuxtLink>
        <span class="hidden text-xs font-medium text-[#838c7e] lg:block">CUSTOMER DASHBOARD <span class="mx-2 text-[#bdc5b7]">/</span>{{ route.path === '/dashboard/profile' ? 'MY PROFILE' : 'OVERVIEW' }}</span>
        <div class="ml-auto flex items-center gap-4">
          <a href="mailto:humblemk40@gmail.com" class="hidden text-xs font-semibold text-[#5c6e5b] transition hover:text-[#173d2c] sm:block">Help &amp; support</a>
          <NuxtLink to="/dashboard/profile" aria-label="Open profile" class="grid size-9 place-items-center rounded-full bg-[#edf3e5] text-sm font-bold text-[#47733b]">U</NuxtLink>
        </div>
      </header>

      <slot />
    </div>
  </main>
</template>