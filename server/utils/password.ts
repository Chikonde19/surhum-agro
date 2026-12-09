import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual
} from 'node:crypto'

const SCRYPT_COST = 16_384
const SCRYPT_BLOCK_SIZE = 8
const SCRYPT_PARALLELIZATION = 1
const KEY_LENGTH = 64

function deriveKey(password: string, salt: Buffer) {
  return new Promise<Buffer>((resolve, reject) => {
    scryptCallback(
      password,
      salt,
      KEY_LENGTH,
      {
        N: SCRYPT_COST,
        r: SCRYPT_BLOCK_SIZE,
        p: SCRYPT_PARALLELIZATION
      },
      (error, key) => error ? reject(error) : resolve(key as Buffer)
    )
  })
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16)
  const key = await deriveKey(password, salt)

  return [
    'scrypt',
    SCRYPT_COST,
    SCRYPT_BLOCK_SIZE,
    SCRYPT_PARALLELIZATION,
    salt.toString('base64url'),
    key.toString('base64url')
  ].join('$')
}

export async function verifyPassword(password: string, storedHash: string) {
  if (typeof storedHash !== 'string') return false

  const [algorithm, cost, blockSize, parallelization, saltText, keyText] = storedHash.split('$')

  if (algorithm !== 'scrypt' || !cost || !blockSize || !parallelization || !saltText || !keyText) {
    return false
  }

  const salt = Buffer.from(saltText, 'base64url')
  const expectedKey = Buffer.from(keyText, 'base64url')
  const N = Number(cost)
  const r = Number(blockSize)
  const p = Number(parallelization)

  if (
    !salt.length || expectedKey.length !== KEY_LENGTH ||
    !Number.isSafeInteger(N) || N < 2 || N > SCRYPT_COST || (N & (N - 1)) !== 0 ||
    !Number.isSafeInteger(r) || r < 1 || r > 16 ||
    !Number.isSafeInteger(p) || p < 1 || p > 4
  ) {
    return false
  }

  const actualKey = await new Promise<Buffer>((resolve, reject) => {
    scryptCallback(password, salt, expectedKey.length, { N, r, p }, (error, key) => {
      error ? reject(error) : resolve(key as Buffer)
    })
  })

  return timingSafeEqual(actualKey, expectedKey)
}