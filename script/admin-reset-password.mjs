import { MongoClient } from 'mongodb'
import { hashPassword } from '../server/utils/password.ts'

const uri = process.env.NUXT_MONGODB_URI
const dbName = process.env.NUXT_MONGODB_DB || 'SURHUM-AGRO'
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
const password = process.env.ADMIN_PASSWORD

if (!uri || !email || !password) {
  console.error('Missing administrator reset information. Check NUXT_MONGODB_URI, ADMIN_EMAIL, and ADMIN_PASSWORD in .env.')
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

  const users = client.db(dbName).collection('users')
  const result = await users.updateOne(
    { email, role: 'admin' },
    {
      $set: {
        password: await hashPassword(password),
        isActive: true,
        updatedAt: new Date()
      }
    }
  )

  if (result.matchedCount === 0) {
    const existing = await users.findOne({ email }, { projection: { role: 1 } })
    if (existing) {
      console.error(`An account with ADMIN_EMAIL exists, but its role is '${existing.role ?? 'unset'}'. Only an existing admin account can be reset by this command.`)
    } else {
      console.error('No account matches ADMIN_EMAIL. Check ADMIN_EMAIL or run admin:create if the account does not exist.')
    }
    process.exitCode = 1
  } else {
    console.log('Administrator password updated successfully. You can now sign in with ADMIN_EMAIL and ADMIN_PASSWORD.')
  }
} catch (error) {
  console.error('Administrator password reset failed:', error.message)
  process.exitCode = 1
} finally {
  await client.close()
}