import { getCurrentUser } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const user = await getCurrentUser(event)

  if (!user) {
    return {
      authenticated: false,
      user: null
    }
  }

  return {
    authenticated: true,
    user: {
      id: user._id.toString(),
      name: user.name,
      firstName: user.firstName ?? user.name.split(/\s+/)[0] ?? '',
      lastName: user.lastName ?? user.name.split(/\s+/).slice(1).join(' '),
      email: user.email,
      role: user.role,
      phone: user.phone ?? '',
      farmName: user.farmName ?? '',
      location: user.location ?? '',
      farmType: user.farmType ?? '',
      profileImage: user.profileImage ?? ''
    }
  }
})
