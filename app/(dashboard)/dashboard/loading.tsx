export default function Loading() {
  return (
    <div className="container py-10" aria-busy="true">
      <span className="sr-only">Loading your dashboard…</span>
      <div className="h-8 w-64 animate-pulse rounded bg-muted" />
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="h-56 animate-pulse rounded-xl bg-muted" />
        <div className="h-56 animate-pulse rounded-xl bg-muted" />
      </div>
    </div>
  );
}
