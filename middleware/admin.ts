export default defineNuxtRouteMiddleware(async () => {
  try {
    const fetchWithRequestHeaders = useRequestFetch()
    const session = await fetchWithRequestHeaders<{
      authenticated: boolean
      user: { role: string } | null
    }>('/api/auth/me')

    if (!session.authenticated) {
      return navigateTo('/login')
    }

    if (session.user?.role !== 'admin') {
      return navigateTo('/dashboard/dash')
    }
  } catch {
    return navigateTo('/login')
  }
})