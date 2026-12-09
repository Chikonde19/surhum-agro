import { ObjectId } from 'mongodb'
import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'
import { enquiryStatusSchema } from '../../../utils/adminSchemas'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id') || ''
  const result = enquiryStatusSchema.safeParse(await readBody(event))
  if (!ObjectId.isValid(id) || !result.success) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid enquiry update.' })
  }

  const update = await (await connectToDatabase()).db.collection('enquiries').updateOne(
    { _id: new ObjectId(id) },
    { $set: { ...result.data, updatedAt: new Date() } }
  )
  if (!update.matchedCount) throw createError({ statusCode: 404, statusMessage: 'Enquiry not found.' })
  return { success: true }
})