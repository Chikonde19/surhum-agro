import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'
import { defaultProducts } from '../../../../utils/catalog'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const { db } = await connectToDatabase()
  const products = db.collection('products')
  await products.createIndex({ id: 1 }, { unique: true })
  await products.bulkWrite(defaultProducts.map((product) => ({
    updateOne: {
      filter: { id: product.id },
      update: { $setOnInsert: { ...product, isActive: true, createdAt: new Date() } },
      upsert: true
    }
  })))
  return products.find({}, { projection: { _id: 0 } }).sort({ number: 1, name: 1 }).toArray()
})