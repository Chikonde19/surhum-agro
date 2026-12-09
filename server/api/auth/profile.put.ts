import { z } from 'zod'
import { requireUser } from '../../utils/auth'
import { connectToDatabase } from '../../utils/mongodb'

const profileSchema = z.object({
  firstName: z.string().trim().min(1).max(50),
  lastName: z.string().trim().min(1).max(50),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(30).optional().default(''),
  farmName: z.string().trim().max(100).optional().default(''),
  location: z.string().trim().max(100).optional().default(''),
  farmType: z.enum(['', 'Crop farming', 'Livestock', 'Mixed farming', 'Horticulture', 'Other']).optional().default(''),
  profileImage: z.string().max(300_000).refine((value) => value === '' || /^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(value), 'Please upload a valid profile photo.').optional().default('')
})

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const result = profileSchema.safeParse(await readBody(event))

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide valid profile details.'
    })
  }

  const { firstName, lastName, email, phone, farmName, location, farmType, profileImage } = result.data
  const { db } = await connectToDatabase()
  const users = db.collection('users')

  await users.createIndex({ email: 1 }, { unique: true })

  try {
    await users.updateOne(
      { _id: user._id },
      {
        $set: {
          firstName,
          lastName,
          name: `${firstName} ${lastName}`,
          email: email.toLowerCase(),
          phone,
          farmName,
          location,
          farmType,
          profileImage
        }
      }
    )
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
      throw createError({
        statusCode: 409,
        statusMessage: 'An account with this email already exists.'
      })
    }
    throw error
  }

  return {
    success: true,
    user: {
      id: user._id.toString(),
      name: `${firstName} ${lastName}`,
      firstName,
      lastName,
      email: email.toLowerCase(),
      role: user.role,
      phone,
      farmName,
      location,
      farmType,
      profileImage
    }
  }
})
