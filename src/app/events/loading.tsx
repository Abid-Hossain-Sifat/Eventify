export default function EventsLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-8 max-w-2xl space-y-3 animate-pulse">
        <div className="h-3.5 w-36 rounded bg-[#E8E5DF]" />
        <div className="h-10 w-80 max-w-full rounded-xl bg-[#E8E5DF]" />
        <div className="h-5 w-96 max-w-full rounded-lg bg-[#E8E5DF]" />
      </div>

      <div className="mb-8 h-14 w-full animate-pulse rounded-2xl border border-[#E8E5DF] bg-white" />

      <div className="mb-8 flex flex-wrap gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-8 w-24 animate-pulse rounded-full bg-[#E8E5DF]" />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-[380px] w-full max-w-full min-w-0 animate-pulse rounded-[20px] border border-[#E8E5DF] bg-white p-4 flex flex-col gap-4"
          >
            <div className="aspect-[16/10] w-full rounded-xl bg-[#F3F1EC]" />
            <div className="h-5 w-3/4 rounded bg-[#F3F1EC]" />
            <div className="h-4 w-1/2 rounded bg-[#F3F1EC]" />
            <div className="mt-auto h-8 w-full rounded bg-[#F3F1EC]" />
          </div>
        ))}
      </div>
    </main>
  )
}

