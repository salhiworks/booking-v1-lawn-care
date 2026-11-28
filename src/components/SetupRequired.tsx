// Production builds without Supabase settings show this instead of the site
// (never demo data or the demo admin).
export default function SetupRequired() {
  return (
    <div className="min-h-screen bg-cream-50 grid place-items-center px-6">
      <div className="card max-w-lg p-8 md:p-10 text-center">
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-forest-900 tracking-tight">
          This website isn't connected to its database yet.
        </h1>
        <p className="mt-4 text-sm text-ink-700 leading-relaxed">
          Site owner: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your hosting environment
          variables, then redeploy.
        </p>
      </div>
    </div>
  )
}
