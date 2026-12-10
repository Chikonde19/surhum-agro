import { createHash, randomBytes } from 'node:crypto'
import { z } from 'zod'
import { connectToDatabase } from '../../utils/mongodb'
import { sendPasswordResetEmail } from '../../utils/email'

const requestSchema = z.object({ email: z.string().trim().email().max(254) })
const genericResponse = {
  success: true,
  message: 'If an account exists for that email, a password reset link will be sent shortly.'
}

export default defineEventHandler(async (event) => {
  const parsed = requestSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid email address.' })
  }

  const { db } = await connectToDatabase()
  const user = await db.collection('users').findOne({ email: parsed.data.email.toLowerCase() })
  if (!user || user.isActive === false) return genericResponse

  const token = randomBytes(32).toString('base64url')
  const tokenHash = createHash('sha256').update(token).digest('hex')
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000)
  const tokens = db.collection('passwordResetTokens')
  await tokens.createIndex({ tokenHash: 1 }, { unique: true })
  await tokens.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })
  await tokens.deleteMany({ userId: user._id })
  await tokens.insertOne({ userId: user._id, tokenHash, expiresAt, createdAt: new Date() })

  const config = useRuntimeConfig()
  const baseUrl = config.appBaseUrl
  let origin: string
  try {
    if (!baseUrl) throw new Error('Application URL is missing')
    const parsedBase = new URL(baseUrl)
    if (!['http:', 'https:'].includes(parsedBase.protocol)) throw new Error('Invalid protocol')
    origin = parsedBase.origin
  } catch {
    await tokens.deleteOne({ tokenHash })
    throw createError({ statusCode: 500, statusMessage: 'The application URL is not configured correctly.' })
  }

  try {
    await sendPasswordResetEmail(user.email, `${origin}/reset-password?token=${encodeURIComponent(token)}`)
  } catch (error) {
    await tokens.deleteOne({ tokenHash })
    throw error
  }

  return genericResponse
})
