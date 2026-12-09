import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'
import { productSchema } from '../../../utils/adminSchemas'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id') || ''
  const result = productSchema.safeParse(await readBody(event))

  if (!result.success || result.data?.id !== id) {
    throw createError({ statusCode: 400, statusMessage: 'Please provide valid product details.' })
  }

  const { db } = await connectToDatabase()
  const update = await db.collection('products').updateOne(
    { id },
    {
      $set: {
        ...result.data,
        images: result.data.images?.length ? result.data.images : [result.data.image],
        image: result.data.images?.[0] || result.data.image,
        updatedAt: new Date()
      }
    }
  )

  if (!update.matchedCount) {
    throw createError({ statusCode: 404, statusMessage: 'Product not found.' })
  }

  return { success: true }
})
