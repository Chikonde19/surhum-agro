import { z } from 'zod'
import { connectToDatabase } from '../../utils/mongodb'
import { createUserSession } from '../../utils/auth'
import { verifyPassword } from '../../utils/password'

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
  remember: z.boolean().optional().default(false)
})

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const result = loginSchema.safeParse(body)

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid email or password.'
    })
  }

  const email = result.data.email.toLowerCase()

  const { db } = await connectToDatabase()

  const user = await db.collection('users')
    .findOne({ email })

  if (
    !user ||
    !['customer', 'admin'].includes(user.role) ||
    user.isActive === false ||
    !(await verifyPassword(result.data.password, user.password))
  ) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid email or password.'
    })
  }

  await createUserSession(event, user._id, result.data.remember)

  return {
    success: true,
    message: 'Login successful.',
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role
    }
  }
})