import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

function isEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left)
  const rightBuffer = Buffer.from(right)

  if (leftBuffer.length !== rightBuffer.length) {
    return false
  }

  return timingSafeEqual(leftBuffer, rightBuffer)
}

function verifyLegacyPassword(password: string, storedPassword: string) {
  return isEqual(password, storedPassword)
}

function verifyScryptPassword(password: string, storedHash: string) {
  const [algorithm, salt, derivedKey] = storedHash.split('$')
  if (algorithm !== 'scrypt' || !salt || !derivedKey) {
    return false
  }

  const calculatedKey = scryptSync(password, salt, 64).toString('hex')
  return isEqual(calculatedKey, derivedKey)
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex')
  const derivedKey = scryptSync(password, salt, 64).toString('hex')

  return `scrypt$${salt}$${derivedKey}`
}

export function verifyPassword(password: string, storedHash: string) {
  if (storedHash.startsWith('scrypt$')) {
    return verifyScryptPassword(password, storedHash)
  }

  return verifyLegacyPassword(password, storedHash)
}