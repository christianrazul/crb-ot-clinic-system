import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core'

export const userRoleEnum = pgEnum('user_role', ['owner', 'secretary', 'therapist'])
export const staffTypeEnum = pgEnum('staff_type', [
  'ot',
  'ot_aide',
  'st',
  'sped_teacher',
  'secretary',
  'owner',
])

export const clientStatusEnum = pgEnum('client_status', [
  'inquiry',
  'evaluation_scheduled',
  'evaluation_complete',
  'active',
  'inactive',
  'discharged',
])

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  fullName: text('full_name').notNull(),
  role: userRoleEnum('role').notNull(),
  staffType: staffTypeEnum('staff_type').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  rateAmount: integer('rate_amount').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
})

export const clients = pgTable('clients', {
  id: uuid('id').defaultRandom().primaryKey(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  guardianName: text('guardian_name').notNull(),
  guardianPhone: text('guardian_phone').notNull(),
  status: clientStatusEnum('status').notNull().default('inquiry'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
})
