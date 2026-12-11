import { z } from 'zod'
import { defaultProducts } from '../../../utils/catalog'
import { getCurrentUser } from '../../utils/auth'
import { connectToDatabase } from '../../utils/mongodb'

const enquirySchema = z.object({
  phone: z.string().trim().min(5).max(30),
  productId: z.string().trim().max(80),
  message: z.string().trim().min(5).max(2000)
})

export default defineEventHandler(async (event) => {
  const user = await getCurrentUser(event)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Please register or log in with a customer account before sending an enquiry.' })
  }
  if (user.role !== 'customer') {
    throw createError({ statusCode: 403, statusMessage: 'Only registered customer accounts can send enquiries.' })
  }

  const result = enquirySchema.safeParse(await readBody(event))
  if (!result.success) {
    throw createError({ statusCode: 400, statusMessage: 'Please provide valid enquiry details.' })
  }

  const { db } = await connectToDatabase()
  const storedProduct = await db.collection('products').findOne({ id: result.data.productId, isActive: { $ne: false } })
  const product = storedProduct || defaultProducts.find((item) => item.id === result.data.productId)

  if (!product) {
    throw createError({ statusCode: 404, statusMessage: 'The selected product is unavailable.' })
  }

  const enquiry = {
    ...result.data,
    name: user.name,
    email: user.email,
    productName: product.name,
    status: 'new',
    adminNote: '',
    createdAt: new Date()
  }
  const insert = await db.collection('enquiries').insertOne(enquiry)

  return { success: true, id: insert.insertedId.toString(), message: 'Your enquiry has been sent.' }
})
