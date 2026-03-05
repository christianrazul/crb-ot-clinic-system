function App() {
  const modules = [
    'Client Intake',
    'Session Scheduling',
    'Payments & Credits',
    'Payroll',
    'Reports',
  ]

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <header className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            CRB OT Clinic
          </p>
          <h1 className="mt-2 text-3xl font-semibold">Operations Management System</h1>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
            Bootstrap is ready. Next steps are building role-based workflows for
            admin, secretary, and therapist operations.
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <article
              key={module}
              className="rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <h2 className="text-base font-medium">{module}</h2>
              <p className="mt-2 text-sm text-muted-foreground">Scaffolded and ready for feature implementation.</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}

export default App
