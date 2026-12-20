export default function GlobalLoading() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-7xl items-center justify-center px-4 py-16">
      <div className="flex flex-col items-center gap-3">
        <div
          aria-hidden="true"
          className="size-9 animate-spin rounded-full border-3 border-[#6C3CE9] border-t-transparent"
        />
        <p className="text-sm font-medium text-[#5C596E]">Loading Eventify...</p>
      </div>
    </main>
  )
}

