import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'
import { productSchema } from '../../../utils/adminSchemas'

const MAX_PRODUCTS = 35

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const result = productSchema.safeParse(await readBody(event))

  if (!result.success) {
    const firstIssue = result.error.issues[0]
    const field = firstIssue?.path.join('.') || 'product'
    throw createError({ statusCode: 400, statusMessage: `Invalid ${field}: ${firstIssue?.message || 'check the product details.'}` })
  }

  const { db } = await connectToDatabase()
  const products = db.collection('products')
  await products.createIndex({ id: 1 }, { unique: true })

  const activeCount = await products.countDocuments({ isActive: { $ne: false } })
  if (activeCount >= MAX_PRODUCTS) {
    throw createError({ statusCode: 409, statusMessage: `The catalogue is limited to ${MAX_PRODUCTS} active products. Archive a product before adding another.` })
  }

  const product = {
    ...result.data,
    images: result.data.images?.length ? result.data.images : [result.data.image],
    image: result.data.images?.[0] || result.data.image,
    number: String(activeCount + 1).padStart(2, '0'),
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
