<script setup>
definePageMeta({ middleware: 'admin' })

useHead({
  title: 'Admin | SURHUM AGRO',
  meta: [{ name: 'description', content: 'Manage SURHUM AGRO products, customers, enquiries and quote requests.' }]
})

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'products', label: 'Products' },
  { id: 'customers', label: 'Customers' },
  { id: 'enquiries', label: 'Enquiries' },
  { id: 'orders', label: 'Order requests' },
  { id: 'branding', label: 'Website logo' }
]

const activeTab = ref('overview')
const loading = ref(false)
const error = ref('')
const notice = ref('')
const showLogoutConfirmation = ref(false)
const overview = ref({ customers: 0, disabledCustomers: 0, products: 0, openEnquiries: 0, openOrders: 0 })
const products = ref([])
const customers = ref([])
const enquiries = ref([])
const orders = ref([])
const editingId = ref('')
const pointsText = ref('')
const savingEnquiryId = ref('')
const savingOrderId = ref('')
const imageInput = ref(null)
const imageBusy = ref(false)
const logoInput = ref(null)
const logoImage = ref('')
const logoBusy = ref(false)
const MAX_PRODUCT_IMAGES = 5
const productForm = reactive({
  id: '', name: '', category: '', summary: '', description: '', image: '', images: [], imageAlt: '', price: '', icon: '🌱', isActive: true
})

const productFields = [
  { key: 'name', label: 'Product name', type: 'text' },
  { key: 'id', label: 'URL key', type: 'text' },
  { key: 'category', label: 'Category', type: 'text' },
  { key: 'summary', label: 'Short summary', type: 'textarea' },
  { key: 'description', label: 'Product description', type: 'textarea' },
  { key: 'imageAlt', label: 'Image description', type: 'text' },
  { key: 'icon', label: 'Icon', type: 'text' }
]

async function loadAdminData() {
  loading.value = true
  error.value = ''
  try {
    const productList = await $fetch('/api/admin/products')
    const [summary, customerList, enquiryList, orderList] = await Promise.all([
      $fetch('/api/admin/overview'),
      $fetch('/api/admin/customers'),
      $fetch('/api/admin/enquiries'),
      $fetch('/api/admin/orders')
    ])
    overview.value = summary
    products.value = productList
    customers.value = customerList
    enquiries.value = enquiryList
    orders.value = orderList
    const settings = await $fetch('/api/site-settings').catch(() => ({ logo: '' }))
    logoImage.value = settings.logo || ''
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not load admin data. Check the database connection and retry.'
  } finally {
    loading.value = false
  }
}

async function handleLogoImage(event) {
  const file = event.target.files?.[0]
  if (!file) return
  error.value = ''
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    error.value = 'Choose a JPG, PNG, or WebP logo image.'
    event.target.value = ''
    return
  }
  if (file.size > 12 * 1024 * 1024) {
    error.value = 'The logo must be smaller than 12 MB.'
    event.target.value = ''
    return
  }
  logoBusy.value = true
  try {
    const objectUrl = URL.createObjectURL(file)
    try {
      const image = new Image()
      image.src = objectUrl
      await image.decode()
      const scale = Math.min(1, 700 / Math.max(image.naturalWidth, image.naturalHeight))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(image.naturalWidth * scale)
      canvas.height = Math.round(image.naturalHeight * scale)
      const context = canvas.getContext('2d')
      if (!context) throw new Error('Could not prepare this image.')
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.82))
      if (!blob || blob.size > 320 * 1024) throw new Error('Logo is too large after compression. Choose a smaller image.')
      logoImage.value = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(new Error('Could not read this image.'))
        reader.readAsDataURL(blob)
      })
    } finally {
      URL.revokeObjectURL(objectUrl)
    }
  } catch (uploadError) {
    error.value = uploadError.message || 'Could not process this logo.'
  } finally {
    logoBusy.value = false
    event.target.value = ''
  }
}

async function saveLogo() {
  error.value = ''
  notice.value = ''
  if (logoBusy.value || !logoImage.value) return
  try {
    await $fetch('/api/admin/site-settings', { method: 'PUT', body: { logo: logoImage.value } })
    notice.value = 'Website logo updated.'
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not save the website logo.'
  }
}

function resetProductForm() {
  editingId.value = ''
  pointsText.value = ''
  Object.assign(productForm, {
    id: '', name: '', category: '', summary: '', description: '', image: '', images: [], imageAlt: '', price: '', icon: '🌱', isActive: true
  })
  if (imageInput.value) imageInput.value.value = ''
}

async function prepareProductImage(file) {
  const objectUrl = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = objectUrl
    await image.decode()

    const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(image.naturalWidth * scale)
    canvas.height = Math.round(image.naturalHeight * scale)
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Could not prepare this image.')
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.78))

    if (!blob || blob.size > 650 * 1024) {
      throw new Error('An image is too large after compression. Choose smaller images.')
    }

    return await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = () => reject(new Error('Could not read an image.'))
      reader.readAsDataURL(blob)
    })
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

async function handleProductImages(event) {
  const files = Array.from(event.target.files || [])
  if (!files.length) return
  error.value = ''

  if (productForm.images.length + files.length > MAX_PRODUCT_IMAGES) {
    error.value = `Add up to ${MAX_PRODUCT_IMAGES} photos. Remove a photo before adding more.`
    event.target.value = ''
    return
  }
  if (files.some((file) => !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))) {
    error.value = 'Choose JPG, PNG, or WebP images.'
    event.target.value = ''
    return
  }
  if (files.some((file) => file.size > 12 * 1024 * 1024)) {
    error.value = 'Each image must be smaller than 12 MB.'
    event.target.value = ''
    return
  }

  imageBusy.value = true
  try {
    const preparedImages = await Promise.all(files.map(prepareProductImage))
    productForm.images.push(...preparedImages)
    productForm.image = productForm.images[0] || ''
  } catch (uploadError) {
    error.value = uploadError.message || 'Could not process this image.'
  } finally {
    imageBusy.value = false
    event.target.value = ''
  }
}

function removeProductImage(index) {
  productForm.images.splice(index, 1)
  productForm.image = productForm.images[0] || ''
}

function editProduct(product) {
  editingId.value = product.id
  pointsText.value = (product.points || []).join('\n')
  Object.assign(productForm, {
    id: product.id,
    name: product.name,
    category: product.category,
    summary: product.summary,
    description: product.description,
    image: product.image,
    images: product.images?.length ? [...product.images].slice(0, MAX_PRODUCT_IMAGES) : product.image ? [product.image] : [],
    imageAlt: product.imageAlt,
    price: product.price ?? '',
    icon: product.icon,
    isActive: product.isActive !== false
  })
  activeTab.value = 'products'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function saveProduct() {
  notice.value = ''
  error.value = ''
  if (imageBusy.value) return
  if (!productForm.images.length) {
    error.value = 'Add at least one product photo before saving.'
    return
  }
  const body = { ...productForm, image: productForm.images[0], images: [...productForm.images], price: Number(productForm.price), points: pointsText.value.split('\n').map((point) => point.trim()).filter(Boolean) }
  try {
    await $fetch(editingId.value ? `/api/admin/products/${editingId.value}` : '/api/admin/products', {
      method: editingId.value ? 'PUT' : 'POST',
      body
    })
    notice.value = editingId.value ? 'Product updated.' : 'Product added.'
    resetProductForm()
    await loadAdminData()
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not save this product.'
  }
}

async function archiveProduct(product) {
  if (!window.confirm(`Archive ${product.name}? It will no longer appear in the public catalogue.`)) return
  try {
    await $fetch(`/api/admin/products/${product.id}`, { method: 'PATCH' })
    notice.value = `${product.name} archived.`
    await loadAdminData()
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not archive this product.'
  }
}

async function deleteProduct(product) {
  if (!window.confirm(`Permanently delete ${product.name}? This cannot be undone. Use Archive instead if you may want to restore it later.`)) return
  error.value = ''
  notice.value = ''
  try {
    await $fetch(`/api/admin/products/${product.id}`, { method: 'DELETE' })
    notice.value = `${product.name} permanently deleted.`
    if (editingId.value === product.id) resetProductForm()
    await loadAdminData()
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not delete this product.'
  }
}

async function updateEnquiry(enquiry) {
  savingEnquiryId.value = enquiry.id
  error.value = ''
  notice.value = ''
  try {
    await $fetch(`/api/admin/enquiries/${enquiry.id}`, {
      method: 'PUT',
      body: { status: enquiry.status, adminNote: enquiry.adminNote || '' }
    })
    notice.value = 'Enquiry updated.'
    await loadAdminData()
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not update this enquiry.'
  } finally {
    savingEnquiryId.value = ''
  }
}

async function updateOrder(order) {
  error.value = ''
  notice.value = ''
  const quoteAmount = order.quoteAmount === '' || order.quoteAmount === null ? null : Number(order.quoteAmount)
  if (['quoted', 'completed'].includes(order.status) && quoteAmount === null) {
    error.value = 'Enter a quote amount before marking this request quoted or completed.'
    return
  }

  savingOrderId.value = order.id
  try {
    const response = await $fetch(`/api/admin/orders/${order.id}`, {
      method: 'PUT',
      body: { status: order.status, adminNote: order.adminNote || '', quoteAmount }
    })
    await loadAdminData()
    if (response.confirmationEmailSent === false) error.value = response.message
    else notice.value = response.message || 'Order request updated.'
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not update this order request.'
  } finally {
    savingOrderId.value = ''
  }
}

async function toggleCustomer(customer) {
  try {
    await $fetch(`/api/admin/customers/${customer.id}`, {
      method: 'PUT',
      body: { isActive: !customer.isActive }
    })
    notice.value = `${customer.name}'s account ${customer.isActive ? 'disabled' : 'enabled'}.`
    await loadAdminData()
  } catch (requestError) {
    error.value = requestError?.data?.statusMessage || 'Could not update this customer account.'
  }
}

async function confirmLogout() {
  await $fetch('/api/auth/logout', { method: 'POST' }).catch(() => undefined)
  await navigateTo('/')
}

onMounted(loadAdminData)
</script>

<template>
  <main class="min-h-screen bg-[#f4f6f0] text-[#203126]">
    <header class="bg-[#173d2c] text-white">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <div>
          <NuxtLink to="/admin" class="text-sm font-extrabold tracking-tight">SURHUM <span class="text-lime-300">AGRO</span></NuxtLink>
          <p class="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">Administrator workspace</p>
        </div>
        <div class="flex items-center gap-3">
          <NuxtLink to="/admin" class="text-xs font-semibold text-white/75 hover:text-white">Admin home</NuxtLink>
          <button type="button" class="rounded border border-white/25 px-3 py-2 text-xs font-bold hover:bg-white/10" @click="showLogoutConfirmation = true">Log out</button>
        </div>
      </div>
    </header>

    <div class="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-10">
      <div class="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p class="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#779647]">SURHUM AGRO</p><h1 class="font-serif text-4xl text-[#173d2c]">Admin dashboard</h1><p class="mt-2 text-sm text-[#7b8478]">Manage the catalogue, customer accounts, enquiries and quote requests.</p></div>
        <button type="button" class="rounded-lg border border-[#cfd9c6] bg-white px-4 py-2.5 text-xs font-bold text-[#36543a] hover:border-[#83a94b]" :disabled="loading" @click="loadAdminData">{{ loading ? 'Refreshing…' : 'Refresh data' }}</button>
      </div>

      <p v-if="error" role="alert" class="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{{ error }}</p>
      <p v-if="notice" role="status" class="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">{{ notice }}</p>

      <nav class="mb-7 flex gap-2 overflow-x-auto border-b border-[#dfe5d9] pb-3" aria-label="Admin sections">
        <button v-for="item in tabs" :key="item.id" type="button" :aria-current="activeTab === item.id ? 'page' : undefined" :class="['whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-bold', activeTab === item.id ? 'bg-[#173d2c] text-white' : 'bg-white text-[#526252] hover:bg-[#edf3e5]']" @click="activeTab = item.id">{{ item.label }}</button>
      </nav>

      <section v-if="activeTab === 'overview'" aria-labelledby="overview-title">
        <h2 id="overview-title" class="sr-only">Overview</h2>
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article v-for="stat in [{ label: 'Customers', value: overview.customers }, { label: 'Disabled accounts', value: overview.disabledCustomers }, { label: 'Active products', value: overview.products }, { label: 'Open enquiries', value: overview.openEnquiries }, { label: 'Open order requests', value: overview.openOrders }]" :key="stat.label" class="rounded-xl border border-[#e3e9de] bg-white p-5 shadow-sm">
            <p class="text-xs font-semibold text-[#758071]">{{ stat.label }}</p><p class="mt-3 font-serif text-4xl text-[#173d2c]">{{ stat.value }}</p>
          </article>
        </div>
        <div class="mt-6 rounded-xl border border-[#e3e9de] bg-white p-5 text-sm leading-6 text-[#637064]">
          <h2 class="mb-2 font-bold text-[#294432]">Order workflow</h2>
          <p>Customers submit quote requests from product pages. Review the request, enter a quote amount in ZMW, and update its status. This portal does not take payment or confirm stock automatically.</p>
        </div>
      </section>

      <section v-if="activeTab === 'branding'" aria-labelledby="branding-title" class="max-w-2xl rounded-xl border border-[#e3e9de] bg-white p-6 shadow-sm">
        <h2 id="branding-title" class="font-serif text-2xl text-[#173d2c]">Website logo</h2>
        <p class="mt-2 text-sm leading-6 text-[#758071]">Upload a logo to replace the “S” mark throughout the public website and customer pages. Use a transparent PNG or WebP for best results.</p>
        <div class="mt-6 flex min-h-32 items-center justify-center rounded-lg border border-dashed border-[#cfd9c6] bg-[#f8faf5] p-5">
          <img v-if="logoImage" :src="logoImage" alt="Website logo preview" class="max-h-24 max-w-full object-contain">
          <span v-else class="grid size-16 place-items-center rounded-full border border-[#83a94b] font-serif text-3xl">S</span>
        </div>
        <div class="mt-5 flex flex-wrap items-center gap-3">
          <input ref="logoInput" type="file" accept="image/jpeg,image/png,image/webp" class="sr-only" @change="handleLogoImage">
          <button type="button" class="rounded-lg border border-[#cfd9c6] px-4 py-2.5 text-xs font-bold text-[#36543a] hover:bg-[#f4f6f0]" :disabled="logoBusy" @click="logoInput?.click()">{{ logoBusy ? 'Preparing…' : 'Choose logo' }}</button>
          <button type="button" class="rounded-lg bg-[#47733b] px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50" :disabled="logoBusy || !logoImage" @click="saveLogo">Save logo</button>
          <span class="text-xs text-[#758071]">JPG, PNG, WebP · up to 12 MB</span>
        </div>
      </section>

      <section v-else-if="activeTab === 'products'" class="grid gap-6 xl:grid-cols-[minmax(300px,0.8fr)_1.2fr]" aria-labelledby="products-title">
        <form class="h-fit space-y-4 rounded-xl border border-[#e3e9de] bg-white p-5 shadow-sm" @submit.prevent="saveProduct">
          <div class="flex items-center justify-between gap-3"><h2 id="products-title" class="font-serif text-2xl text-[#173d2c]">{{ editingId ? 'Edit product' : 'Add a product' }}</h2><div class="flex items-center gap-3"><span class="text-xs text-[#758071]">{{ overview.products }}/35 active</span><button v-if="editingId" type="button" class="text-xs font-semibold text-[#66843c] hover:underline" @click="resetProductForm">Cancel</button></div></div>
          <div class="space-y-2">
            <label class="block text-xs font-bold text-[#364538]">Product photos (up to {{ MAX_PRODUCT_IMAGES }})
              <input ref="imageInput" type="file" accept="image/jpeg,image/png,image/webp" multiple :disabled="productForm.images.length >= MAX_PRODUCT_IMAGES || imageBusy" class="mt-1 block w-full rounded border border-[#dce2d6] px-3 py-2 text-sm font-normal file:mr-3 file:rounded file:border-0 file:bg-[#edf3e8] file:px-3 file:py-2 file:text-xs file:font-bold file:text-[#36543a] disabled:opacity-60" @change="handleProductImages">
            </label>
            <p class="text-[11px] text-[#758071]">Choose several JPG, PNG, or WebP photos at once. The first photo is the main image; you can remove photos before saving. {{ productForm.images.length }}/{{ MAX_PRODUCT_IMAGES }} added.</p>
            <div v-if="imageBusy" class="text-xs text-[#758071]" role="status">Preparing photos…</div>
            <div v-if="productForm.images.length" class="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div v-for="(image, index) in productForm.images" :key="`${index}-${image.slice(0, 40)}`" class="relative">
                <img :src="image" :alt="`Product photo ${index + 1} preview`" class="h-28 w-full rounded-lg border border-[#e3e9de] object-cover">
                <span v-if="index === 0" class="absolute left-1 top-1 rounded bg-[#173d2c] px-2 py-1 text-[10px] font-bold text-white">Main</span>
                <button type="button" class="absolute right-1 top-1 rounded bg-white/95 px-2 py-1 text-[10px] font-bold text-red-700 shadow" :aria-label="`Remove photo ${index + 1}`" @click="removeProductImage(index)">Remove</button>
              </div>
            </div>
          </div>
          <label v-for="field in productFields" :key="field.key" class="block text-xs font-bold text-[#364538]">{{ field.label }}
            <textarea v-if="field.type === 'textarea'" v-model.trim="productForm[field.key]" required maxlength="1500" :rows="field.key === 'description' ? 4 : 2" class="mt-1 w-full rounded border border-[#dce2d6] px-3 py-2 text-sm font-normal"></textarea>
            <input v-else v-model.trim="productForm[field.key]" :type="field.type" required maxlength="500" class="mt-1 w-full rounded border border-[#dce2d6] px-3 py-2 text-sm font-normal">
          </label>
          <label class="block text-xs font-bold text-[#364538]">Price (ZMW)
            <input v-model.number="productForm.price" type="number" min="0" step="0.01" required class="mt-1 w-full rounded border border-[#dce2d6] px-3 py-2 text-sm font-normal" placeholder="e.g. 250.00">
          </label>
          <label class="block text-xs font-bold text-[#364538]">Product highlights, one per line<textarea v-model="pointsText" required rows="3" class="mt-1 w-full rounded border border-[#dce2d6] px-3 py-2 text-sm font-normal"></textarea></label>
          <label v-if="editingId" class="flex items-center gap-2 text-xs font-semibold text-[#526252]"><input v-model="productForm.isActive" type="checkbox">Visible in public catalogue</label>
          <button type="submit" :disabled="imageBusy || (!editingId && overview.products >= 35)" class="w-full rounded-lg bg-[#47733b] px-4 py-3 text-sm font-bold text-white hover:bg-[#315e31] disabled:cursor-not-allowed disabled:opacity-60">{{ imageBusy ? 'Preparing photos…' : editingId ? 'Save product' : overview.products >= 35 ? 'Product limit reached' : 'Add product' }}</button>
        </form>

        <div class="space-y-3">
          <article v-for="product in products" :key="product.id" class="flex flex-col gap-4 rounded-xl border border-[#e3e9de] bg-white p-4 shadow-sm sm:flex-row sm:items-center">
            <img :src="product.image" :alt="product.imageAlt" class="h-20 w-full rounded-lg object-cover sm:w-28">
            <div class="min-w-0 flex-1"><p class="text-[10px] font-bold uppercase tracking-wide text-[#779647]">{{ product.category }}</p><h3 class="mt-1 font-bold text-[#294432]">{{ product.name }}</h3><p v-if="product.price != null" class="mt-1 text-sm font-bold text-[#47733b]">{{ new Intl.NumberFormat('en-ZM', { style: 'currency', currency: 'ZMW' }).format(product.price) }}</p><p class="mt-1 text-xs text-[#879083]">/{{ product.id }} · {{ product.isActive === false ? 'Archived' : 'Published' }}</p></div>
            <div class="flex flex-wrap gap-2"><button type="button" class="rounded border border-[#cfd9c6] px-3 py-2 text-xs font-bold text-[#36543a]" @click="editProduct(product)">Edit</button><button v-if="product.isActive !== false" type="button" class="rounded border border-amber-200 px-3 py-2 text-xs font-bold text-amber-800" @click="archiveProduct(product)">Archive</button><button type="button" class="rounded border border-red-200 px-3 py-2 text-xs font-bold text-red-700" @click="deleteProduct(product)">Delete</button></div>
          </article>
          <p v-if="!loading && !products.length" class="rounded-xl border border-dashed border-[#cfd9c6] bg-white p-6 text-sm text-[#758071]">No products found.</p>
        </div>
      </section>

      <section v-else-if="activeTab === 'customers'" aria-labelledby="customers-title" class="overflow-hidden rounded-xl border border-[#e3e9de] bg-white shadow-sm">
        <div class="border-b border-[#edf0e9] p-5"><h2 id="customers-title" class="font-serif text-2xl text-[#173d2c]">Customer accounts</h2><p class="mt-1 text-xs text-[#879083]">Showing the latest 500 customer accounts.</p></div>
        <div class="overflow-x-auto"><table class="w-full min-w-[760px] text-left text-sm"><thead class="bg-[#f7f8f4] text-xs text-[#758071]"><tr><th class="px-5 py-3">Name</th><th class="px-5 py-3">Email</th><th class="px-5 py-3">Phone</th><th class="px-5 py-3">Joined</th><th class="px-5 py-3">Account</th><th class="px-5 py-3"></th></tr></thead><tbody><tr v-for="customer in customers" :key="customer.id" class="border-t border-[#edf0e9]"><td class="px-5 py-3 font-semibold text-[#294432]">{{ customer.name }}</td><td class="px-5 py-3">{{ customer.email }}</td><td class="px-5 py-3">{{ customer.phone || '—' }}</td><td class="px-5 py-3 text-xs text-[#758071]">{{ customer.createdAt ? new Date(customer.createdAt).toLocaleDateString() : '—' }}</td><td class="px-5 py-3">{{ customer.isActive ? 'Active' : 'Disabled' }}</td><td class="px-5 py-3"><button type="button" class="rounded border border-[#cfd9c6] px-3 py-2 text-xs font-bold text-[#36543a]" @click="toggleCustomer(customer)">{{ customer.isActive ? 'Disable' : 'Enable' }}</button></td></tr></tbody></table></div>
        <p v-if="!loading && !customers.length" class="p-5 text-sm text-[#758071]">No customer accounts yet.</p>
      </section>

      <section v-else-if="activeTab === 'enquiries'" class="space-y-4" aria-labelledby="enquiries-title">
        <h2 id="enquiries-title" class="font-serif text-2xl text-[#173d2c]">Product enquiries</h2>
        <article v-for="enquiry in enquiries" :key="enquiry.id" class="rounded-xl border border-[#e3e9de] bg-white p-5 shadow-sm">
          <div class="flex flex-col justify-between gap-3 sm:flex-row"><div><h3 class="font-bold text-[#294432]">{{ enquiry.productName }}</h3><p class="mt-1 text-xs text-[#758071]">{{ enquiry.name }} · <a class="underline" :href="`mailto:${enquiry.email}`">{{ enquiry.email }}</a> · {{ enquiry.phone || 'No phone' }}</p><p class="mt-3 whitespace-pre-wrap text-sm text-[#526252]">{{ enquiry.message }}</p></div><time class="text-xs text-[#879083]">{{ new Date(enquiry.createdAt).toLocaleString() }}</time></div>
          <div class="mt-4 grid gap-3 sm:grid-cols-[180px_1fr_auto]"><label class="text-xs font-bold text-[#526252]">Status<select v-model="enquiry.status" class="mt-1 w-full rounded border border-[#dce2d6] p-2"><option value="new">New</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option></select></label><label class="text-xs font-bold text-[#526252]">Internal note<textarea v-model="enquiry.adminNote" rows="2" maxlength="1000" class="mt-1 w-full rounded border border-[#dce2d6] p-2 font-normal"></textarea></label><button type="button" :disabled="savingEnquiryId === enquiry.id" class="self-end rounded bg-[#47733b] px-4 py-2.5 text-xs font-bold text-white disabled:opacity-60" @click="updateEnquiry(enquiry)">{{ savingEnquiryId === enquiry.id ? 'Saving…' : 'Save' }}</button></div>
        </article>
        <p v-if="!loading && !enquiries.length" class="rounded-xl border border-dashed border-[#cfd9c6] bg-white p-6 text-sm text-[#758071]">No enquiries yet.</p>
      </section>

      <section v-else-if="activeTab === 'orders'" class="space-y-4" aria-labelledby="orders-title">
        <h2 id="orders-title" class="font-serif text-2xl text-[#173d2c]">Order quote requests</h2>
        <article v-for="order in orders" :key="order.id" class="rounded-xl border border-[#e3e9de] bg-white p-5 shadow-sm">
          <div class="flex flex-col justify-between gap-3 sm:flex-row"><div><h3 class="font-bold text-[#294432]">{{ order.quantity }} × {{ order.productName }}</h3><p class="mt-1 text-xs text-[#758071]">{{ order.name }} · <a class="underline" :href="`mailto:${order.email}`">{{ order.email }}</a> · {{ order.phone }}</p><p v-if="order.confirmationEmailStatus" class="mt-2 text-xs" :class="order.confirmationEmailStatus === 'sent' ? 'text-[#47733b]' : 'text-amber-700'">Confirmation email: {{ order.confirmationEmailStatus }}</p><p v-if="order.message" class="mt-3 whitespace-pre-wrap text-sm text-[#526252]">{{ order.message }}</p></div><time class="text-xs text-[#879083]">{{ new Date(order.createdAt).toLocaleString() }}</time></div>
          <div class="mt-4 grid gap-3 sm:grid-cols-[180px_200px_1fr_auto]"><label class="text-xs font-bold text-[#526252]">Status<select v-model="order.status" class="mt-1 w-full rounded border border-[#dce2d6] p-2"><option value="pending">Pending</option><option value="in_review">In review</option><option value="quoted">Quoted</option><option value="confirmed">Confirmed</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></label><label class="text-xs font-bold text-[#526252]">Quote (ZMW)<input v-model.number="order.quoteAmount" type="number" min="0" step="0.01" :required="['quoted', 'completed'].includes(order.status)" class="mt-1 w-full rounded border border-[#dce2d6] p-2 font-normal"></label><label class="text-xs font-bold text-[#526252]">Internal note<textarea v-model="order.adminNote" rows="2" maxlength="1000" class="mt-1 w-full rounded border border-[#dce2d6] p-2 font-normal"></textarea></label><button type="button" :disabled="savingOrderId === order.id" class="self-end rounded bg-[#47733b] px-4 py-2.5 text-xs font-bold text-white disabled:opacity-60" @click="updateOrder(order)">{{ savingOrderId === order.id ? 'Saving…' : 'Save' }}</button></div>
        </article>
        <p v-if="!loading && !orders.length" class="rounded-xl border border-dashed border-[#cfd9c6] bg-white p-6 text-sm text-[#758071]">No order requests yet.</p>
      </section>
    </div>
  </main>
  <Teleport to="body">
    <div v-if="showLogoutConfirmation" class="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" @click.self="showLogoutConfirmation = false">
      <section role="dialog" aria-modal="true" aria-labelledby="admin-logout-title" class="w-full max-w-sm rounded-xl bg-white p-6 text-[#203126] shadow-2xl">
        <h2 id="admin-logout-title" class="font-serif text-2xl text-[#173d2c]">Log out?</h2>
        <p class="mt-3 text-sm leading-6 text-[#637064]">Are you sure you want to log out?</p>
        <div class="mt-6 flex justify-end gap-3">
          <button type="button" class="rounded-lg border border-[#cfd9c6] px-4 py-2.5 text-sm font-semibold text-[#36543a] hover:bg-[#f5f7f1]" @click="showLogoutConfirmation = false">No</button>
          <button type="button" class="rounded-lg bg-[#47733b] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#315e31]" @click="confirmLogout">Yes, log out</button>
        </div>
      </section>
    </div>
  </Teleport>
</template>
