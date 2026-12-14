<script setup>
const logo = useState('site-brand-logo', () => '')

onMounted(async () => {
  try {
    const settings = await $fetch('/api/site-settings')
    logo.value = settings.logo || ''
  } catch {
    // Keep the built-in mark available when the database is not configured.
  }
})
</script>

<template>
  <img v-if="logo" :src="logo" alt="" class="site-brand-logo">
  <span v-else>S</span>
</template>
