<script setup>
definePageMeta({ middleware: 'auth' })

useHead({
  title: 'Your profile | SURHUM AGRO',
  meta: [{ name: 'description', content: 'View and update your SURHUM AGRO profile details.' }]
})

const notice = ref('')
const isSaving = ref(false)
const isPreparingPhoto = ref(false)
const showLogoutConfirmation = ref(false)
const photoInput = ref(null)
const { data: session } = await useFetch('/api/auth/me')
const currentUser = computed(() => session.value?.user ?? null)
const userInitial = computed(() => currentUser.value?.name?.trim()?.charAt(0)?.toUpperCase() || 'U')
const profile = reactive({
  firstName: currentUser.value?.firstName ?? '',
  lastName: currentUser.value?.lastName ?? '',
  email: currentUser.value?.email ?? '',
  phone: currentUser.value?.phone ?? '',
  farmName: currentUser.value?.farmName ?? '',
  location: currentUser.value?.location ?? '',
  farmType: currentUser.value?.farmType ?? '',
  profileImage: currentUser.value?.profileImage ?? ''
})

async function handleProfilePhoto(event) {
  const file = event.target.files?.[0]
  if (!file) return
  notice.value = ''

  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    notice.value = 'Choose a JPG, PNG, or WebP profile photo.'
    event.target.value = ''
    return
  }
  if (file.size > 8 * 1024 * 1024) {
    notice.value = 'Choose a profile photo smaller than 8 MB.'
    event.target.value = ''
    return
  }

  isPreparingPhoto.value = true
  const objectUrl = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = objectUrl
    await image.decode()
    const scale = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Could not prepare this photo.')
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.8))
    if (!blob || blob.size > 200 * 1024) throw new Error('Choose a smaller profile photo.')

    profile.profileImage = await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = () => reject(new Error('Could not read this photo.'))
      reader.readAsDataURL(blob)
    })
    notice.value = 'Photo ready. Save your profile to keep it.'
  } catch (photoError) {
    notice.value = photoError.message || 'Could not prepare this photo.'
    event.target.value = ''
  } finally {
    URL.revokeObjectURL(objectUrl)
    isPreparingPhoto.value = false
  }
}

function removeProfilePhoto() {
  profile.profileImage = ''
  if (photoInput.value) photoInput.value.value = ''
  notice.value = 'Photo removed. Save your profile to confirm.'
}

async function confirmLogout() {
  await $fetch('/api/auth/logout', { method: 'POST' }).catch(() => undefined)
  await navigateTo('/')
}

async function saveProfile() {
  notice.value = ''
  isSaving.value = true
  try {
    const result = await $fetch('/api/auth/profile', {
      method: 'PUT',
      body: profile
    })
    session.value = { authenticated: true, user: result.user }
    notice.value = 'Your profile has been saved.'
  } catch (error) {
    notice.value = error?.data?.statusMessage || 'Unable to save your profile. Please try again.'
  } finally {
    isSaving.value = false
  }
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
        <NuxtLink to="/dashboard/dash" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
          <span class="text-base" aria-hidden="true">◫</span> Overview
        </NuxtLink>
        <NuxtLink to="/products" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
          <span class="text-base" aria-hidden="true">▦</span> Browse products
        </NuxtLink>
        <NuxtLink to="/dashboard/orders" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
          <span class="text-base" aria-hidden="true">▤</span> Order history
        </NuxtLink>
        <NuxtLink to="/dashboard/profile" aria-current="page" class="flex items-center gap-3 rounded-lg bg-white/10 px-3 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/10">
          <span class="text-base text-lime-200" aria-hidden="true">♙</span> My profile
        </NuxtLink>
        <a href="mailto:humblemk40@gmail.com" class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
          <span class="text-base" aria-hidden="true">✉</span> Contact support
        </a>
      </nav>

      <div class="mt-auto rounded-xl border border-white/10 bg-white/[0.06] p-4">
        <span class="mb-3 grid size-9 place-items-center rounded-full bg-lime-200/10 text-lg text-lime-200" aria-hidden="true">✳</span>
        <p class="mb-1 text-xs font-semibold text-white">Here to help your farm grow</p>
        <p class="mb-3 text-[10px] leading-5 text-white/60">Questions about your account or a product?</p>
        <a href="mailto:humblemk40@gmail.com" class="text-[10px] font-bold text-lime-200 hover:text-white">Contact our team ↗</a>
      </div>
      <NuxtLink to="/dashboard/dash" class="mt-5 px-3 py-2 text-xs text-white/60 transition hover:text-white">← Dashboard home</NuxtLink>
      <button type="button" class="mt-1 px-3 py-2 text-left text-xs text-white/60 transition hover:text-white" @click="showLogoutConfirmation = true">Log out</button>
    </aside>

    <div class="min-w-0 flex-1">
      <header class="flex h-[72px] items-center justify-between border-b border-[#e7eae2] bg-white px-5 sm:px-8 lg:px-10">
        <NuxtLink to="/dashboard/dash" class="inline-flex items-center gap-2 text-sm font-extrabold tracking-tight text-[#173d2c] lg:hidden">
          <SiteBrandMark class="grid size-9 place-items-center rounded-full border border-[#83a94b] font-serif text-lg" />
          <span>SURHUM <span class="text-[#83a94b]">AGRO</span></span>
        </NuxtLink>
        <span class="hidden text-xs font-medium text-[#838c7e] lg:block">CUSTOMER DASHBOARD <span class="mx-2 text-[#bdc5b7]">/</span> MY PROFILE</span>
        <div class="ml-auto flex items-center gap-4">
          <a href="mailto:humblemk40@gmail.com" class="text-xs font-semibold text-[#5c6e5b] transition hover:text-[#173d2c]">Help &amp; support</a>
          <button type="button" class="text-xs font-semibold text-[#5c6e5b] transition hover:text-[#173d2c]" @click="showLogoutConfirmation = true">Log out</button>
          <span class="grid size-9 place-items-center overflow-hidden rounded-full bg-[#edf3e5] text-sm font-bold text-[#47733b]" aria-label="User profile">
            <img v-if="currentUser?.profileImage" :src="currentUser.profileImage" alt="" class="size-full object-cover">
            <span v-else>{{ currentUser?.name?.trim()?.charAt(0)?.toUpperCase() || 'U' }}</span>
          </span>
        </div>
      </header>

      <nav class="flex gap-4 overflow-x-auto border-b border-[#e7eae2] bg-white px-5 py-3 text-xs font-semibold text-[#5c6e5b] lg:hidden" aria-label="Dashboard navigation">
        <NuxtLink to="/dashboard/dash">Overview</NuxtLink><NuxtLink to="/dashboard/orders">Order history</NuxtLink><NuxtLink to="/products">Products</NuxtLink><NuxtLink to="/dashboard/profile" aria-current="page" class="text-[#47733b]">My profile</NuxtLink>
      </nav>

      <div class="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div class="mb-8">
          <p class="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#779647]">Account details</p>
          <h1 class="font-serif text-4xl tracking-tight text-[#173d2c] sm:text-5xl">Your profile.</h1>
          <p class="mt-3 max-w-xl text-sm leading-6 text-[#7b8478]">Keep your contact information up to date so our team can better support your farm.</p>
        </div>

        <div class="mb-6 flex flex-col gap-4 rounded-xl border border-[#e5e9e0] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <span class="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[#edf3e5] font-serif text-2xl text-[#47733b]">
            <img v-if="profile.profileImage" :src="profile.profileImage" alt="Profile photo preview" class="size-full object-cover">
            <span v-else>{{ userInitial }}</span>
          </span>
          <div>
            <p class="text-sm font-bold text-[#294432]">{{ currentUser?.name || 'Your SURHUM AGRO account' }}</p>
            <p class="mt-1 text-xs leading-5 text-[#879083]">{{ currentUser?.email }}</p>
            <div class="mt-3 flex flex-wrap gap-3">
              <label class="cursor-pointer rounded-lg border border-[#cfd9c6] px-3 py-2 text-[10px] font-bold text-[#36543a] hover:border-[#83a94b]">
                {{ isPreparingPhoto ? 'Preparing photo…' : profile.profileImage ? 'Change photo' : 'Add profile photo' }}
                <input ref="photoInput" type="file" accept="image/jpeg,image/png,image/webp" class="sr-only" :disabled="isPreparingPhoto" @change="handleProfilePhoto">
              </label>
              <button v-if="profile.profileImage" type="button" class="px-2 py-2 text-[10px] font-semibold text-red-700 hover:underline" @click="removeProfilePhoto">Remove photo</button>
            </div>
            <p class="mt-2 text-[10px] text-[#879083]">JPG, PNG, or WebP. Photos are resized before saving.</p>
          </div>
          <span class="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-[#f1f4ec] px-3 py-1.5 text-[10px] font-semibold text-[#718168] sm:ml-auto sm:mt-0"><span class="size-1.5 rounded-full bg-[#91ad5b]"></span>Profile details</span>
        </div>

        <form class="space-y-6" @submit.prevent="saveProfile">
          <section class="rounded-xl border border-[#e5e9e0] bg-white p-5 sm:p-7" aria-labelledby="personal-details-title">
            <div class="mb-6 border-b border-[#edf0e9] pb-4">
              <p class="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#829075]">Your account</p>
              <h2 id="personal-details-title" class="font-serif text-2xl text-[#173d2c]">Personal details</h2>
            </div>
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="first-name" class="mb-2 block text-xs font-bold text-[#364538]">First name</label>
                <input id="first-name" v-model.trim="profile.firstName" name="firstName" type="text" autocomplete="given-name" placeholder="Enter your first name" required maxlength="50" class="w-full rounded-lg border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3 text-sm outline-none transition placeholder:text-[#a6ada1] focus:border-[#83a94b] focus:bg-white focus:ring-4 focus:ring-[#83a94b]/10">
              </div>
              <div>
                <label for="last-name" class="mb-2 block text-xs font-bold text-[#364538]">Last name</label>
                <input id="last-name" v-model.trim="profile.lastName" name="lastName" type="text" autocomplete="family-name" placeholder="Enter your last name" required maxlength="50" class="w-full rounded-lg border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3 text-sm outline-none transition placeholder:text-[#a6ada1] focus:border-[#83a94b] focus:bg-white focus:ring-4 focus:ring-[#83a94b]/10">
              </div>
              <div>
                <label for="profile-email" class="mb-2 block text-xs font-bold text-[#364538]">Email address</label>
                <input id="profile-email" v-model.trim="profile.email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required maxlength="254" class="w-full rounded-lg border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3 text-sm outline-none transition placeholder:text-[#a6ada1] focus:border-[#83a94b] focus:bg-white focus:ring-4 focus:ring-[#83a94b]/10">
              </div>
              <div>
                <label for="phone" class="mb-2 block text-xs font-bold text-[#364538]">Phone number</label>
                <input id="phone" v-model.trim="profile.phone" name="phone" type="tel" autocomplete="tel" placeholder="+260 ..." maxlength="30" class="w-full rounded-lg border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3 text-sm outline-none transition placeholder:text-[#a6ada1] focus:border-[#83a94b] focus:bg-white focus:ring-4 focus:ring-[#83a94b]/10">
              </div>
            </div>
          </section>

          <section class="rounded-xl border border-[#e5e9e0] bg-white p-5 sm:p-7" aria-labelledby="farm-details-title">
            <div class="mb-6 border-b border-[#edf0e9] pb-4">
              <p class="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#829075]">Help us understand your needs</p>
              <h2 id="farm-details-title" class="font-serif text-2xl text-[#173d2c]">Farm details <span class="font-sans text-xs font-normal text-[#99a092]">(optional)</span></h2>
            </div>
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="farm-name" class="mb-2 block text-xs font-bold text-[#364538]">Farm or business name</label>
                <input id="farm-name" v-model.trim="profile.farmName" name="farmName" type="text" placeholder="Enter farm or business name" maxlength="100" class="w-full rounded-lg border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3 text-sm outline-none transition placeholder:text-[#a6ada1] focus:border-[#83a94b] focus:bg-white focus:ring-4 focus:ring-[#83a94b]/10">
              </div>
              <div>
                <label for="location" class="mb-2 block text-xs font-bold text-[#364538]">Farm location</label>
                <input id="location" v-model.trim="profile.location" name="location" type="text" placeholder="District, province" maxlength="100" class="w-full rounded-lg border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3 text-sm outline-none transition placeholder:text-[#a6ada1] focus:border-[#83a94b] focus:bg-white focus:ring-4 focus:ring-[#83a94b]/10">
              </div>
              <div class="sm:col-span-2">
                <label for="farm-type" class="mb-2 block text-xs font-bold text-[#364538]">Main farming activity</label>
                <select id="farm-type" v-model="profile.farmType" name="farmType" class="w-full rounded-lg border border-[#dce2d6] bg-[#fbfcf9] px-4 py-3 text-sm text-[#657064] outline-none transition focus:border-[#83a94b] focus:bg-white focus:ring-4 focus:ring-[#83a94b]/10">
                  <option value="">Select an activity</option>
                  <option>Crop farming</option>
                  <option>Livestock</option>
                  <option>Mixed farming</option>
                  <option>Horticulture</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </section>

          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p v-if="notice" role="status" class="text-xs text-[#47733b]">{{ notice }}</p>
            <span v-else class="text-[10px] leading-5 text-[#969e91]">Your profile is private to your account.</span>
            <button type="submit" :disabled="isSaving || isPreparingPhoto" class="inline-flex items-center justify-center gap-3 rounded-lg bg-[#47733b] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#315e31] focus:outline-none focus:ring-4 focus:ring-[#83a94b]/20 disabled:cursor-wait disabled:opacity-70">
              {{ isSaving ? 'Saving…' : 'Save profile' }} <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>

        <footer class="mt-10 flex flex-col gap-2 border-t border-[#e3e8df] pt-5 text-[10px] text-[#99a092] sm:flex-row sm:items-center sm:justify-between">
          <span>© {{ new Date().getFullYear() }} SURHUM AGRO</span>
          <NuxtLink to="/dashboard/dash" class="font-semibold text-[#73816e] hover:text-[#173d2c]">← Back to dashboard</NuxtLink>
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
