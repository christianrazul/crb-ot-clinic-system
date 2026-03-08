CREATE TYPE "public"."client_status" AS ENUM('inquiry', 'evaluation_scheduled', 'evaluation_complete', 'active', 'inactive', 'discharged');--> statement-breakpoint
CREATE TYPE "public"."staff_type" AS ENUM('ot', 'ot_aide', 'st', 'sped_teacher', 'secretary', 'owner');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('owner', 'secretary', 'therapist');--> statement-breakpoint
CREATE TABLE "clients" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"first_name" text NOT NULL,
	"last_name" text NOT NULL,
	"guardian_name" text NOT NULL,
	"guardian_phone" text NOT NULL,
	"status" "client_status" DEFAULT 'inquiry' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"full_name" text NOT NULL,
	"role" "user_role" NOT NULL,
	"staff_type" "staff_type" NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"rate_amount" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
