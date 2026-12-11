export default defineNuxtRouteMiddleware(async () => {
  try {
    const fetchWithRequestHeaders = useRequestFetch()
    const session = await fetchWithRequestHeaders<{
      authenticated: boolean
      user: { role: string } | null
    }>('/api/auth/me')

    if (!session.authenticated) {
      return navigateTo('/login', { replace: true })
    }

    if (session.user?.role !== 'admin') {
      return navigateTo('/dashboard/dash', { replace: true })
    }
  } catch {
    return navigateTo('/login', { replace: true })
  }
})
