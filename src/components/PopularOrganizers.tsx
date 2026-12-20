import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export interface RealOrganizerSummary {
  id: string
  name: string
  eventCount: number
}

export function PopularOrganizers({
  organizers,
}: {
  organizers: RealOrganizerSummary[]
}) {
  if (organizers.length === 0) return null

  const getInitials = (name: string) =>
    name
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'O'

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
            Hosts in Dhaka
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-4xl">
            Organizers behind the scenes
          </h2>
        </div>
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6C3CE9] hover:underline"
        >
          Browse all events <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {organizers.map((organizer) => (
          <Link
            key={organizer.id}
            href={`/events?organizerId=${encodeURIComponent(organizer.id)}`}
            className="group flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-[#E8E5DF] bg-white p-6 shadow-[0_2px_8px_rgba(20,18,31,0.02)] transition-all duration-200 hover:-translate-y-1 hover:border-[#6C3CE9]/35 hover:shadow-[0_14px_30px_-12px_rgba(20,18,31,0.12)]"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#6C3CE9]/10 font-display text-base font-extrabold text-[#6C3CE9] transition-colors group-hover:bg-[#6C3CE9] group-hover:text-white">
                {getInitials(organizer.name)}
              </span>
              <ArrowUpRight
                className="size-4 shrink-0 text-[#5C596E] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#6C3CE9]"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold text-[#14121F] group-hover:text-[#6C3CE9] transition-colors truncate">
                {organizer.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#5C596E]">
                {organizer.eventCount} {organizer.eventCount === 1 ? 'live event' : 'live events'}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
