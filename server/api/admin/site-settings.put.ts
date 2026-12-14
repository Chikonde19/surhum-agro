import { requireAdmin } from '../../utils/auth'
import { connectToDatabase } from '../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const body = await readBody(event)
  const logo = body?.logo
  if (typeof logo !== 'string' || logo.length > 450_000 || !/^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(logo)) {
    throw createError({ statusCode: 400, statusMessage: 'Choose a valid JPG, PNG, or WebP logo image.' })
  }
  const { db } = await connectToDatabase()
  await db.collection('siteSettings').updateOne(
    { _id: 'branding' },
    { $set: { logo, updatedAt: new Date() } },
    { upsert: true }
  )
  return { success: true }
})
