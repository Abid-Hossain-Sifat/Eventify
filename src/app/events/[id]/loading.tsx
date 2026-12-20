export default function EventDetailLoading() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-5 w-36 animate-pulse rounded bg-[#E8E5DF]" />
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_0.75fr] lg:gap-10">
        <div className="min-w-0 space-y-6 animate-pulse">
          <div className="aspect-[16/9] w-full rounded-[22px] bg-[#E8E5DF]" />
          <div className="h-6 w-28 rounded-full bg-[#E8E5DF]" />
          <div className="h-12 w-3/4 max-w-full rounded-xl bg-[#E8E5DF]" />
          <div className="h-24 w-full rounded-2xl bg-white border border-[#E8E5DF]" />
          <div className="h-40 w-full rounded-2xl bg-white border border-[#E8E5DF]" />
        </div>
        <div className="h-96 min-w-0 animate-pulse rounded-[20px] border border-[#E8E5DF] bg-white" />
      </div>
    </main>
  )
}

