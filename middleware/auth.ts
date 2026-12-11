export default defineNuxtRouteMiddleware(async (to) => {
  try {
    const fetchWithRequestHeaders = useRequestFetch()
    const session = await fetchWithRequestHeaders<{
      authenticated: boolean
      user: { role: string } | null
    }>('/api/auth/me')

    if (!session.authenticated) {
      return navigateTo({ path: '/login', query: { redirect: to.fullPath } }, { replace: true })
    }
    if (session.user?.role === 'admin') {
      return navigateTo('/admin', { replace: true })
    }
  } catch {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } }, { replace: true })
  }
})
