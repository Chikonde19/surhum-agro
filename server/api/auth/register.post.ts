import { z } from 'zod'
import { ObjectId } from 'mongodb'
import { connectToDatabase } from '../../utils/mongodb'
import { createUserSession } from '../../utils/auth'
import { hashPassword } from '../../utils/password'

const registerSchema = z.object({
  firstName: z.string().trim().min(1).max(50),
  lastName: z.string().trim().min(1).max(50),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
  remember: z.boolean().optional().default(false)
})

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const result = registerSchema.safeParse(body)

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide valid registration details.'
    })
  }

  const { firstName, lastName, password } = result.data
  const name = `${firstName} ${lastName}`
  const email = result.data.email.toLowerCase()

  const { db } = await connectToDatabase()
  const users = db.collection('users')

  await users.createIndex({ email: 1 }, { unique: true })

  const existingUser = await users
    .findOne({ email })

  if (existingUser) {
    throw createError({
      statusCode: 409,
      statusMessage: 'An account with this email already exists.'
    })
  }

  const hashedPassword = await hashPassword(password)

  const newUser = {
    name,
    firstName,
    lastName,
    email,
    password: hashedPassword,
    role: 'customer' as const,
    isActive: true,
    createdAt: new Date()
  }

  let insertedId: ObjectId
  try {
    insertedId = (await users.insertOne(newUser)).insertedId
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
      throw createError({
        statusCode: 409,
        statusMessage: 'An account with this email already exists.'
      })
    }
    throw error
  }

  await createUserSession(event, insertedId, result.data.remember)

  return {
    success: true,
    message: 'Your SURHUM AGRO account has been created.',
    user: {
      id: insertedId.toString(),
      name,
      firstName,
      lastName,
      email,
      role: 'customer'
    }
  }
})