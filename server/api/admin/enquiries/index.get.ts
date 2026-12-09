import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const { db } = await connectToDatabase()
  const enquiries = await db.collection('enquiries').find().sort({ createdAt: -1 }).limit(500).toArray()
  return enquiries.map(({ _id, ...enquiry }) => ({ id: _id.toString(), ...enquiry }))
})