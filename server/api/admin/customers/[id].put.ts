import { ObjectId } from 'mongodb'
import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'
import { customerStatusSchema } from '../../../utils/adminSchemas'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id') || ''
  const result = customerStatusSchema.safeParse(await readBody(event))
  if (!ObjectId.isValid(id) || !result.success) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid customer account update.' })
  }

  const update = await (await connectToDatabase()).db.collection('users').updateOne(
    { _id: new ObjectId(id), role: 'customer' },
    { $set: { isActive: result.data.isActive, updatedAt: new Date() } }
  )
  if (!update.matchedCount) throw createError({ statusCode: 404, statusMessage: 'Customer account not found.' })
  return { success: true }
})