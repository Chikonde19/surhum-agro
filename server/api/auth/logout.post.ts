import { endUserSession } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  try {
    await endUserSession(event)
  } catch {
    // Clear the browser cookie even if MongoDB is temporarily unavailable.
  }

  return {
    success: true,
    message: 'You have logged out successfully.'
  }
})