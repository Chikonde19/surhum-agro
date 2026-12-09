export default defineNuxtRouteMiddleware(async () => {
  try {
    const fetchWithRequestHeaders = useRequestFetch()
    const session = await fetchWithRequestHeaders<{
      authenticated: boolean
      user: { role: string } | null
    }>('/api/auth/me')

    if (session.authenticated) {
      return navigateTo(session.user?.role === 'admin' ? '/admin' : '/dashboard/dash')
    }
  } catch {
    // Let guests use the login and registration pages if session lookup fails.
  }
})
