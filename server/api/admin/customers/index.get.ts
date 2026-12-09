import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const { db } = await connectToDatabase()
  const customers = await db.collection('users')
    .find({ role: 'customer' }, { projection: { name: 1, firstName: 1, lastName: 1, email: 1, phone: 1, createdAt: 1, isActive: 1 } })
    .sort({ createdAt: -1 })
    .limit(500)
    .toArray()

  return customers.map(({ _id, ...customer }) => ({ id: _id.toString(), isActive: customer.isActive !== false, ...customer }))
})