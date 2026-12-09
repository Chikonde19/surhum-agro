import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const { db } = await connectToDatabase()
  const orders = await db.collection('orders').find().sort({ createdAt: -1 }).limit(500).toArray()
  return orders.map(({ _id, ...order }) => ({ id: _id.toString(), ...order }))
})