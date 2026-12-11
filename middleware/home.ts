export default defineNuxtRouteMiddleware(async () => {
  try {
    const fetchWithRequestHeaders = useRequestFetch()
    const session = await fetchWithRequestHeaders<{
      authenticated: boolean
      user: { role: string } | null
    }>('/api/auth/me')

    if (!session.authenticated) return

    return navigateTo(session.user?.role === 'admin' ? '/admin' : '/dashboard/dash', { replace: true })
  } catch {
    // Keep the public landing page available if session lookup is unavailable.
  }
})
