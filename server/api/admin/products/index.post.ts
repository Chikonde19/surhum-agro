import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'
import { productSchema } from '../../../utils/adminSchemas'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const result = productSchema.safeParse(await readBody(event))

  if (!result.success) {
    throw createError({ statusCode: 400, statusMessage: 'Please provide valid product details.' })
  }

  const { db } = await connectToDatabase()
  const products = db.collection('products')
  await products.createIndex({ id: 1 }, { unique: true })

  const product = {
    ...result.data,
    number: String(await products.countDocuments({ isActive: { $ne: false } }) + 1).padStart(2, '0'),
    createdAt: new Date(),
    updatedAt: new Date()
  }

  try {
    await products.insertOne(product)
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
      throw createError({ statusCode: 409, statusMessage: 'A product with this URL key already exists.' })
    }
    throw error
  }

  return { success: true, product: { ...product, _id: undefined } }
})