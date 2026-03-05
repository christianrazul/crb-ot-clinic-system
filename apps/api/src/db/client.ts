import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

let dbInstance: ReturnType<typeof drizzle> | null = null

export function getDb() {
  if (dbInstance) {
    return dbInstance
  }

  const url = process.env.DATABASE_URL
  if (!url) {
    throw new Error('DATABASE_URL is required to initialize the database connection')
  }

  const queryClient = postgres(url, { prepare: false })
  dbInstance = drizzle(queryClient)
  return dbInstance
}
