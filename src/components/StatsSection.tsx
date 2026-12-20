import { CalendarDays, Layers, Ticket, Users } from 'lucide-react'

interface StatsSectionProps {
  liveEventsCount: number
  categoriesCount: number
  openSeatsCount: number
  organizersCount: number
}

export function StatsSection({
  liveEventsCount,
  categoriesCount,
  openSeatsCount,
  organizersCount,
}: StatsSectionProps) {
  if (liveEventsCount <= 0) return null

  const stats = [
    {
      value: liveEventsCount.toLocaleString('en-BD'),
      label: liveEventsCount === 1 ? 'Live Event' : 'Live Events',
      icon: CalendarDays,
    },
    {
      value: categoriesCount.toLocaleString('en-BD'),
      label: categoriesCount === 1 ? 'Category' : 'Categories',
      icon: Layers,
    },
    {
      value: openSeatsCount.toLocaleString('en-BD'),
      label: 'Seats Available',
      icon: Ticket,
    },
    {
      value: organizersCount.toLocaleString('en-BD'),
      label: organizersCount === 1 ? 'Active Organizer' : 'Active Organizers',
      icon: Users,
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map(({ value, label, icon: Icon }) => (
        <div
          key={label}
          className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#E8E5DF] bg-white p-4 shadow-[0_2px_8px_rgba(20,18,31,0.02)] sm:gap-4 sm:p-5"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6C3CE9]/10 text-[#6C3CE9] sm:size-11">
            <Icon className="size-4.5 sm:size-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-xl font-extrabold tracking-tight text-[#14121F] sm:text-2xl">
              {value}
            </p>
            <p className="truncate text-xs font-medium text-[#5C596E]">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
