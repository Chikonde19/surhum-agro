import { requireAdmin } from '../../utils/auth'
import { connectToDatabase } from '../../utils/mongodb'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const { db } = await connectToDatabase()
  const [customers, disabledCustomers, products, enquiries, openOrders] = await Promise.all([
    db.collection('users').countDocuments({ role: 'customer' }),
    db.collection('users').countDocuments({ role: 'customer', isActive: false }),
    db.collection('products').countDocuments({ isActive: { $ne: false } }),
    db.collection('enquiries').countDocuments({ status: { $ne: 'resolved' } }),
    db.collection('orders').countDocuments({ status: { $nin: ['completed', 'cancelled'] } })
  ])

  return { customers, disabledCustomers, products, openEnquiries: enquiries, openOrders }
})