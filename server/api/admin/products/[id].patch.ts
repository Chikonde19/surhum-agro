import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id') || ''
  const result = await (await connectToDatabase()).db.collection('products').updateOne(
    { id },
    { $set: { isActive: false, updatedAt: new Date() } }
  )

  if (!result.matchedCount) {
    throw createError({ statusCode: 404, statusMessage: 'Product not found.' })
  }

  return { success: true }
})
