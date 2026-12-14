import { connectToDatabase } from '../utils/mongodb'

export default defineEventHandler(async () => {
  const { db } = await connectToDatabase()
  const settings = await db.collection('siteSettings').findOne({ _id: 'branding' })
  return { logo: typeof settings?.logo === 'string' ? settings.logo : '' }
})
