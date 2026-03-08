import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

let dbInstance: ReturnType<typeof drizzle> | null = null
let queryClientInstance: ReturnType<typeof postgres> | null = null

export function getDb() {
  if (dbInstance) {
    return dbInstance
  }

  const url = process.env.DATABASE_URL
  if (!url) {
    throw new Error('DATABASE_URL is required to initialize the database connection')
  }

  queryClientInstance = postgres(url, { prepare: false })
  dbInstance = drizzle(queryClientInstance)
  return dbInstance
}

export async function closeDb() {
  if (!queryClientInstance) {
    return
  }

  await queryClientInstance.end({ timeout: 5 })
  queryClientInstance = null
  dbInstance = null
}
