import { MongoClient } from 'mongodb'
import { hashPassword } from '../server/utils/password.ts'

const uri = process.env.NUXT_MONGODB_URI
const dbName = process.env.NUXT_MONGODB_DB || 'SURHUM-AGRO'

const name = process.env.ADMIN_NAME?.trim()
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
const password = process.env.ADMIN_PASSWORD

if (!uri || !name || !email || !password) {
  console.error('Missing administrator setup information.')
  process.exit(1)
}

if (password.length < 12 || password.length > 128) {
  console.error('Admin password must be 12–128 characters.')
  process.exit(1)
}

const client = new MongoClient(uri, {
  connectTimeoutMS: 5000,
  serverSelectionTimeoutMS: 5000
})

try {
  await client.connect()

  const db = client.db(dbName)
  const users = db.collection('users')

  await users.createIndex(
    { email: 1 },
    { unique: true }
  )

  await db.collection('sessions').createIndex(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
  )

  const existing = await users.findOne({ email })

  if (existing) {
    console.error('An account with this email already exists.')
    process.exitCode = 1
  } else {
    const hashedPassword = await hashPassword(password)

    await users.insertOne({
      name,
      email,
      password: hashedPassword,
      role: 'admin',
      isActive: true,
      createdAt: new Date()
    })

    console.log('SURHUM AGRO administrator created successfully.')
  }
} catch (error) {
  console.error('Administrator setup failed:', error.message)
  process.exitCode = 1
} finally {
  await client.close()
}