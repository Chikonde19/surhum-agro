import { connectToDatabase } from '../utils/mongodb'

export default defineEventHandler(async () => {
  try {
    const { db } = await connectToDatabase()

    await db.command({ ping: 1 })

    return {
      success: true,
      message: 'SURHUM AGRO backend is running.',
      database: 'Connected successfully'
    }

  } catch (error) {
    console.error('Database connection error:', error)

    throw createError({
      statusCode: 503,
      statusMessage: 'Database connection unavailable.'
    })
  }
})