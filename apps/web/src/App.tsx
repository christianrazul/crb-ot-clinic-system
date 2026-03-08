import type { AuthUser, LoginCredentials, UserRole } from '@crb/shared'
import type { LucideIcon } from 'lucide-react'
import {
  AlertCircle,
  ArrowRight,
  BriefcaseMedical,
  ClipboardList,
  LoaderCircle,
  Lock,
  LogOut,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { login, logout, fetchCurrentSession } from './lib/auth'
import { cn } from './lib/utils'

type RolePreview = {
  role: UserRole
  label: string
  strapline: string
  description: string
  modules: string[]
  icon: LucideIcon
}

const rolePreviews: RolePreview[] = [
  {
    role: 'owner',
    label: 'Owner',
    strapline: 'Superadmin access',
    description:
      'Full operational visibility across intake, scheduling, billing, payroll, reports, and staff access management.',
    modules: ['Client Intake', 'Scheduling', 'Payments & Credits', 'Payroll', 'Reports', 'User Access'],
    icon: ShieldCheck,
  },
  {
    role: 'secretary',
    label: 'Secretary',
    strapline: 'Front desk coordination',
    description:
      'Handles intake, appointment flow, payment coordination, and daily clinic communication without payroll access.',
    modules: ['Client Intake', 'Scheduling', 'Payments & Credits', 'Daily Queue'],
    icon: ClipboardList,
  },
  {
    role: 'therapist',
    label: 'Therapist',
    strapline: 'Clinical workspace',
    description:
      'Focuses on assigned clients, schedule visibility, and documentation without administrative finance access.',
    modules: ['My Schedule', 'Assigned Clients', 'Session Notes'],
    icon: BriefcaseMedical,
  },
]

const roleBadgeClasses: Record<UserRole, string> = {
  owner: 'bg-accent-soft text-accent',
  secretary: 'bg-[hsl(28_100%_93%)] text-[hsl(24_85%_34%)]',
  therapist: 'bg-[hsl(194_65%_92%)] text-[hsl(197_78%_28%)]',
}

function getRolePreview(role: UserRole) {
  return rolePreviews.find((preview) => preview.role === role) ?? rolePreviews[0]
}

function App() {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
  })
  const [user, setUser] = useState<AuthUser | null>(null)
  const [authError, setAuthError] = useState('')
  const [sessionError, setSessionError] = useState('')
  const [isBootstrapping, setIsBootstrapping] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)

  useEffect(() => {
    let isActive = true

    void fetchCurrentSession()
      .then((session) => {
        if (!isActive) {
          return
        }

        setUser(session.user)
        setSessionError('')
      })
      .catch(() => {
        if (!isActive) {
          return
        }

        setUser(null)
        setSessionError(
          'The web app could not reach the API. Start the API server and verify VITE_API_URL if you are not using the default local address.',
        )
      })
      .finally(() => {
        if (isActive) {
          setIsBootstrapping(false)
        }
      })

    return () => {
      isActive = false
    }
  }, [])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setAuthError('')
    setSessionError('')
    setIsSubmitting(true)

    try {
      const session = await login({
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password,
      })

      setUser(session.user)
      setCredentials({
        email: '',
        password: '',
      })
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Unable to sign in')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleLogout() {
    setAuthError('')
    setIsSigningOut(true)

    try {
      await logout()
      setUser(null)
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Unable to sign out')
    } finally {
      setIsSigningOut(false)
    }
  }

  const activeRole = user ? getRolePreview(user.role) : rolePreviews[0]

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsla(var(--accent)/0.18),transparent_34%),radial-gradient(circle_at_bottom_right,hsla(22_92%_52%/0.14),transparent_28%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-6 py-8 lg:px-10 lg:py-10">
        <header className="flex flex-col gap-4 rounded-[28px] border border-border/80 bg-card/85 px-6 py-5 shadow-[0_24px_80px_-50px_rgba(15,23,42,0.55)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              CRB OT Clinic
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Operations Login
            </h1>
          </div>

          <div className="rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">
            Owner accounts carry superadmin-level access across the application.
          </div>
        </header>

        {isBootstrapping ? (
          <section className="flex min-h-[420px] items-center justify-center rounded-[32px] border border-border/80 bg-card/85 shadow-[0_30px_90px_-50px_rgba(15,23,42,0.45)] backdrop-blur">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <LoaderCircle className="size-5 animate-spin text-accent" />
              Checking your session...
            </div>
          </section>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.85fr)]">
            <section className="rounded-[32px] border border-border/80 bg-card/88 p-6 shadow-[0_30px_90px_-50px_rgba(15,23,42,0.45)] backdrop-blur sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div
                    className={cn(
                      'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em]',
                      roleBadgeClasses[activeRole.role],
                    )}
                  >
                    {user ? `${activeRole.label} workspace` : 'Secure clinic sign-in'}
                  </div>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                    {user ? `Welcome back, ${user.fullName}` : 'Sign in to continue'}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                    {user
                      ? activeRole.description
                      : 'Use your clinic account to open the role-aware operations workspace for owner, secretary, or therapist access.'}
                  </p>
                </div>

                {user ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isSigningOut}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSigningOut ? (
                      <LoaderCircle className="size-4 animate-spin" />
                    ) : (
                      <LogOut className="size-4" />
                    )}
                    {isSigningOut ? 'Signing out...' : 'Log out'}
                  </button>
                ) : null}
              </div>

              {sessionError ? (
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[hsl(20_88%_82%)] bg-[hsl(24_100%_97%)] px-4 py-3 text-sm text-[hsl(22_70%_32%)]">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <p>{sessionError}</p>
                </div>
              ) : null}

              {authError ? (
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[hsl(0_75%_86%)] bg-[hsl(0_100%_98%)] px-4 py-3 text-sm text-[hsl(0_60%_38%)]">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <p>{authError}</p>
                </div>
              ) : null}

              {user ? (
                <div className="mt-8 space-y-6">
                  <div className="grid gap-4 rounded-[28px] bg-muted p-5 sm:grid-cols-[1.1fr_0.9fr]">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        Session Status
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <div
                          className={cn(
                            'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium',
                            roleBadgeClasses[user.role],
                          )}
                        >
                          {activeRole.label}
                        </div>
                        <div className="inline-flex items-center rounded-full bg-white px-3 py-1 text-sm text-muted-foreground">
                          API session active
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-muted-foreground">
                        Signed in as {user.email}. The current shell is ready for the first protected workflows to land behind this role boundary.
                      </p>
                    </div>

                    <div className="rounded-3xl bg-white p-5 shadow-sm">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        Immediate Focus
                      </p>
                      <p className="mt-3 text-lg font-semibold text-foreground">
                        {activeRole.strapline}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {user.role === 'owner'
                          ? 'Full access is available here. This role is intended for system oversight, staffing, payroll, and reporting.'
                          : user.role === 'secretary'
                            ? 'This role is oriented toward client flow, appointments, and day-to-day front desk operations.'
                            : 'This role is constrained to clinical execution, assigned caseloads, and documentation workflows.'}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      Available Modules
                    </p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {activeRole.modules.map((module) => (
                        <article
                          key={module}
                          className="rounded-[24px] border border-border/80 bg-white p-5 shadow-sm"
                        >
                          <p className="text-sm font-semibold text-foreground">{module}</p>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {user.role === 'owner'
                              ? 'Accessible with full clinic oversight and configuration privileges.'
                              : user.role === 'secretary'
                                ? 'Accessible for front desk coordination and operational follow-through.'
                                : 'Accessible within therapist-only workflow boundaries.'}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm font-medium text-foreground">Work email</span>
                      <input
                        type="email"
                        autoComplete="email"
                        value={credentials.email}
                        onChange={(event) =>
                          setCredentials((current) => ({
                            ...current,
                            email: event.target.value,
                          }))
                        }
                        placeholder="owner@crbotclinic.com"
                        className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                        required
                      />
                    </label>

                    <label className="block">
                      <span className="text-sm font-medium text-foreground">Password</span>
                      <input
                        type="password"
                        autoComplete="current-password"
                        value={credentials.password}
                        onChange={(event) =>
                          setCredentials((current) => ({
                            ...current,
                            password: event.target.value,
                          }))
                        }
                        placeholder="Enter your password"
                        className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                        required
                      />
                    </label>
                  </div>

                  <div className="rounded-[28px] bg-muted p-5">
                    <div className="flex items-start gap-3">
                      <div className="rounded-2xl bg-white p-3 text-accent shadow-sm">
                        <Lock className="size-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">Connected clinic sign-in</p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          Credentials are verified by the API and an HTTP-only session cookie restores the workspace on refresh.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={
                      isSubmitting || credentials.email.trim().length === 0 || credentials.password.length === 0
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <LoaderCircle className="size-4 animate-spin" />
                    ) : (
                      <ArrowRight className="size-4" />
                    )}
                    {isSubmitting ? 'Signing in...' : 'Sign in to clinic operations'}
                  </button>
                </form>
              )}
            </section>

            <aside className="grid gap-4">
              {rolePreviews.map((preview) => {
                const Icon = preview.icon
                const isActive = user?.role === preview.role

                return (
                  <article
                    key={preview.role}
                    className={cn(
                      'rounded-[28px] border border-border/80 p-5 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.55)] backdrop-blur transition',
                      isActive ? 'bg-white' : 'bg-card/75',
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={cn('rounded-2xl p-3', roleBadgeClasses[preview.role])}>
                          <Icon className="size-5" />
                        </div>
                        <div>
                          <p className="text-base font-semibold text-foreground">{preview.label}</p>
                          <p className="text-sm text-muted-foreground">{preview.strapline}</p>
                        </div>
                      </div>

                      <div
                        className={cn(
                          'rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em]',
                          roleBadgeClasses[preview.role],
                        )}
                      >
                        {preview.role}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-muted-foreground">
                      {preview.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {preview.modules.map((module) => (
                        <span
                          key={module}
                          className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {module}
                        </span>
                      ))}
                    </div>
                  </article>
                )
              })}
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}

export default App
