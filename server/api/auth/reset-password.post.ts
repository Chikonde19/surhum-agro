import { createHash } from 'node:crypto'
import { z } from 'zod'
import { connectToDatabase } from '../../utils/mongodb'
import { hashPassword } from '../../utils/password'

const resetSchema = z.object({
  token: z.string().min(32).max(128),
  password: z.string().min(10).max(128)
})

export default defineEventHandler(async (event) => {
  const parsed = resetSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Use a valid reset link and a password of at least 10 characters.' })
  }

  const { db } = await connectToDatabase()
  const tokenHash = createHash('sha256').update(parsed.data.token).digest('hex')
  const password = await hashPassword(parsed.data.password)
  const reset = await db.collection('passwordResetTokens').findOneAndDelete({
    tokenHash,
    expiresAt: { $gt: new Date() }
  })

  if (!reset) {
    throw createError({ statusCode: 400, statusMessage: 'This reset link is invalid or has expired. Request a new one.' })
  }

  const result = await db.collection('users').updateOne(
    { _id: reset.userId, isActive: { $ne: false } },
    { $set: { password } }
  )
  if (!result.matchedCount) {
    throw createError({ statusCode: 400, statusMessage: 'This reset link is invalid or has expired. Request a new one.' })
  }

  await db.collection('passwordResetTokens').deleteMany({ userId: reset.userId })
  return { success: true, message: 'Your password has been changed. You can now log in.' }
})
