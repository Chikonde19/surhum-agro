import { z } from 'zod'
import { ObjectId } from 'mongodb'
import { defaultProducts } from '../../../utils/catalog'
import { connectToDatabase } from '../../utils/mongodb'

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(30).optional().default(''),
  productId: z.string().trim().max(80),
  message: z.string().trim().min(5).max(2000)
})

export default defineEventHandler(async (event) => {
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
    email: result.data.email.toLowerCase(),
    productName: product.name,
    status: 'new',
    adminNote: '',
    createdAt: new Date()
  }
  const insert = await db.collection('enquiries').insertOne(enquiry)

  return { success: true, id: insert.insertedId.toString(), message: 'Your enquiry has been sent.' }
})