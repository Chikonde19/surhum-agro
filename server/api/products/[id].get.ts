import { defaultProducts } from '../../../utils/catalog'
import { connectToDatabase } from '../../utils/mongodb'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id') || ''

  try {
    const { db } = await connectToDatabase()
    const product = await db.collection('products').findOne({ id, isActive: { $ne: false } }, { projection: { _id: 0 } })
    if (product) return product

    const isManaged = await db.collection('products').findOne({ id })
    if (isManaged) {
      throw createError({ statusCode: 404, statusMessage: 'Product not found.' })
    }
  } catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error && error.statusCode === 404) throw error
    // Keep the public catalogue available when MongoDB is temporarily offline.
  }

  const product = defaultProducts.find((item) => item.id === id)
  if (!product) {
    throw createError({ statusCode: 404, statusMessage: 'Product not found.' })
  }

  return { ...product, isActive: true }
})