import { defaultProducts, type CatalogProduct } from '../../../utils/catalog'
import { connectToDatabase } from '../../utils/mongodb'

export default defineEventHandler(async () => {
  try {
    const { db } = await connectToDatabase()
    const products = db.collection<CatalogProduct>('products')

    await products.createIndex({ id: 1 }, { unique: true })
    await products.bulkWrite(defaultProducts.map((product) => ({
      updateOne: {
        filter: { id: product.id },
        update: { $setOnInsert: { ...product, isActive: true, createdAt: new Date() } },
        upsert: true
      }
    })))

    return await products.find({ isActive: { $ne: false } }, { projection: { _id: 0, images: 0 } })
      .sort({ number: 1, name: 1 })
      .toArray()
  } catch {
    return defaultProducts.map((product) => ({ ...product, isActive: true }))
  }
})
