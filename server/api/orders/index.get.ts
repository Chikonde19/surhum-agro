import { requireUser } from '../../utils/auth'
import { connectToDatabase } from '../../utils/mongodb'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  if (user.role !== 'customer') {
    throw createError({ statusCode: 403, statusMessage: 'Order history is available to customer accounts.' })
  }

  const { db } = await connectToDatabase()
  const orders = await db.collection('orders')
    .find(
      { userId: user._id },
      {
        projection: {
          productId: 1,
          productName: 1,
          quantity: 1,
          message: 1,
          status: 1,
          quoteAmount: 1,
          currency: 1,
          createdAt: 1,
          updatedAt: 1
        }
      }
    )
    .sort({ createdAt: -1 })
    .limit(100)
    .toArray()

  return orders.map(({ _id, ...order }) => ({ id: _id.toString(), ...order }))
})
