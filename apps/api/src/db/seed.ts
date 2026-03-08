import 'dotenv/config'
import type { StaffType, UserRole } from '@crb/shared'
import { sql } from 'drizzle-orm'
import { hashPassword } from '../auth-password.js'
import { closeDb, getDb } from './client.js'
import { users } from './schema.js'

type SeedAccount = {
  email: string
  fullName: string
  password: string
  role: UserRole
  staffType: StaffType
  rateAmount: number
}

const seedAccounts: SeedAccount[] = [
  {
    email: 'owner@crbotclinic.com',
    fullName: 'Clinic Owner',
    password: 'Owner123!',
    role: 'owner',
    staffType: 'owner',
    rateAmount: 0,
  },
  {
    email: 'secretary@crbotclinic.com',
    fullName: 'Clinic Secretary',
    password: 'Secretary123!',
    role: 'secretary',
    staffType: 'secretary',
    rateAmount: 0,
  },
  {
    email: 'therapist.mia@crbotclinic.com',
    fullName: 'Mia Fernandez',
    password: 'Therapist123!',
    role: 'therapist',
    staffType: 'ot',
    rateAmount: 85000,
  },
  {
    email: 'therapist.noah@crbotclinic.com',
    fullName: 'Noah Reyes',
    password: 'Therapist123!',
    role: 'therapist',
    staffType: 'st',
    rateAmount: 90000,
  },
  {
    email: 'therapist.ava@crbotclinic.com',
    fullName: 'Ava dela Cruz',
    password: 'Therapist123!',
    role: 'therapist',
    staffType: 'sped_teacher',
    rateAmount: 88000,
  },
]

async function seed() {
  const db = getDb()

  await db
    .insert(users)
    .values(
      seedAccounts.map((account) => ({
        email: account.email,
        fullName: account.fullName,
        passwordHash: hashPassword(account.password),
        role: account.role,
        staffType: account.staffType,
        isActive: true,
        rateAmount: account.rateAmount,
      })),
    )
    .onConflictDoUpdate({
      target: users.email,
      set: {
        fullName: sql`excluded.full_name`,
        passwordHash: sql`excluded.password_hash`,
        role: sql`excluded.role`,
        staffType: sql`excluded.staff_type`,
        isActive: sql`excluded.is_active`,
        rateAmount: sql`excluded.rate_amount`,
        updatedAt: sql`now()`,
      },
    })

  console.log('Seeded clinic login accounts:')
  for (const account of seedAccounts) {
    console.log(`- ${account.role}: ${account.email} / ${account.password}`)
  }
}

seed()
  .catch((error) => {
    console.error('Failed to seed clinic login accounts')
    console.error(error)
    process.exitCode = 1
  })
  .finally(async () => {
    await closeDb()
  })