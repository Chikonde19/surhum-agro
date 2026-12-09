import { createHash, randomBytes } from 'node:crypto'

import { ObjectId } from 'mongodb'
import type { H3Event } from 'h3'

import {
  createError,
  getCookie,
  setCookie,
  deleteCookie
} from 'h3'

import { connectToDatabase } from './mongodb'

export interface User {
  _id: ObjectId
  name: string
  firstName?: string
  lastName?: string
  email: string
  password: string
  role: 'customer' | 'admin'
  createdAt: Date
  phone?: string
  farmName?: string
  location?: string
  farmType?: string
  profileImage?: string
  isActive?: boolean
}

interface Session {
  _id?: ObjectId
  userId: ObjectId
  tokenHash: string
  expiresAt: Date
  createdAt: Date
}

const REMEMBERED_SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000

function hashToken(token: string) {
  return createHash('sha256')
    .update(token)
    .digest('hex')
}

function cookieOptions(remember: boolean) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    ...(remember ? { maxAge: REMEMBERED_SESSION_DURATION_MS / 1000 } : {})
  }
}

export async function createUserSession(
  event: H3Event,
  userId: ObjectId,
  remember = false
) {
  const { db } = await connectToDatabase()

  await db.collection<Session>('sessions').createIndex(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
  )

  const token = randomBytes(32).toString('hex')

  const expiresAt = new Date(Date.now() + REMEMBERED_SESSION_DURATION_MS)

  await db.collection<Session>('sessions').insertOne({
    userId,
    tokenHash: hashToken(token),
    expiresAt,
    createdAt: new Date()
  })

  setCookie(event, 'surhum_session', token, {
    ...cookieOptions(remember),
    ...(remember ? { expires: expiresAt } : {})
  })
}

export async function getCurrentUser(event: H3Event) {
  const token = getCookie(event, 'surhum_session')

  if (!token) return null

  const { db } = await connectToDatabase()

  const session = await db.collection<Session>('sessions')
    .findOne({
      tokenHash: hashToken(token),
      expiresAt: { $gt: new Date() }
    })

  if (!session) return null

  const user = await db.collection<User>('users')
    .findOne({
      _id: session.userId
    })

  if (!user) return null
  if (user.isActive === false) return null

  return user
}

export async function requireUser(event: H3Event) {
  const user = await getCurrentUser(event)

  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Please log in to continue.'
    })
  }

  return user
}

export async function requireAdmin(event: H3Event) {
  const user = await requireUser(event)

  if (user.role !== 'admin') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Administrator access required.'
    })
  }

  return user
}

export async function endUserSession(event: H3Event) {
  const token = getCookie(event, 'surhum_session')

  try {
    if (token) {
      const { db } = await connectToDatabase()

      await db.collection('sessions').deleteOne({
        tokenHash: hashToken(token)
      })
    }
  } finally {
    deleteCookie(event, 'surhum_session', {
      path: '/'
    })
  }
}
