export function WelcomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200 ring-inset">
          Frontend initialization successful
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          CRM
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Customer Relationship Management
        </p>
      </section>
    </main>
  )
}

