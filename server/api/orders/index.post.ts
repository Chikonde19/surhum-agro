import { z } from 'zod'
import { getCurrentUser } from '../../utils/auth'
import { defaultProducts } from '../../../utils/catalog'
import { connectToDatabase } from '../../utils/mongodb'

const orderRequestSchema = z.object({
  phone: z.string().trim().min(5).max(30),
  productId: z.string().trim().max(80),
  quantity: z.number().int().min(1).max(100_000),
  message: z.string().trim().max(2000).optional().default('')
})

export default defineEventHandler(async (event) => {
  const user = await getCurrentUser(event)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Please register or log in with a customer account before placing an order.' })
  }
  if (user.role !== 'customer') {
    throw createError({ statusCode: 403, statusMessage: 'Only registered customer accounts can request orders.' })
  }

  const result = orderRequestSchema.safeParse(await readBody(event))
  if (!result.success) {
    throw createError({ statusCode: 400, statusMessage: 'Please provide valid order request details.' })
  }

  const { db } = await connectToDatabase()
  const storedProduct = await db.collection('products').findOne({ id: result.data.productId, isActive: { $ne: false } })
  const product = storedProduct || defaultProducts.find((item) => item.id === result.data.productId)

  if (!product) {
    throw createError({ statusCode: 404, statusMessage: 'The selected product is unavailable.' })
  }

  const order = {
    ...result.data,
    userId: user._id,
    name: user.name,
    email: user.email,
    productName: product.name,
    status: 'pending',
    quoteAmount: null,
    currency: 'ZMW',
    adminNote: '',
    createdAt: new Date(),
    updatedAt: new Date()
  }
  const insert = await db.collection('orders').insertOne(order)

  return {
    success: true,
    id: insert.insertedId.toString(),
    message: 'Your order request has been sent. Our team will contact you with availability and pricing.'
  }
})