import { MongoClient } from 'mongodb'
import { createError } from 'h3'

let clientPromise: Promise<MongoClient> | null = null

export async function connectToDatabase() {
  const config = useRuntimeConfig()

  if (!config.mongodbUri) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Database is not configured. Set NUXT_MONGODB_URI.'
    })
  }

  if (!clientPromise) {
    const client = new MongoClient(config.mongodbUri, {
      connectTimeoutMS: 5000,
      serverSelectionTimeoutMS: 5000
    })

    clientPromise = client.connect().catch((error) => {
      clientPromise = null
      console.error('MongoDB connection failed:', error)
      throw createError({
        statusCode: 503,
        statusMessage: 'Database unavailable. Check the MongoDB URI and network access.'
      })
    })
  }

  const client = await clientPromise

  const db = client.db(config.mongodbDb)

  return { client, db }
}