import { CalendarDays, MapPin, Star, Users } from "lucide-react"

const stats = [
  { value: "500+", label: "Events hosted", icon: CalendarDays },
  { value: "10K+", label: "Happy attendees", icon: Users },
  { value: "50+", label: "Cities covered", icon: MapPin },
  { value: "4.8", label: "Average rating", icon: Star },
]

export function StatsSection() {
  return (
    <section className="grid grid-cols-2 gap-y-8 gap-x-4 border-y border-white/5 py-12 md:flex md:justify-between md:gap-0 w-full">
      {stats.map(({ value, label, icon: Icon }) => (
        <div key={label} className="flex items-center gap-4 group justify-center md:justify-start">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(168,85,247,0.1)] transition-transform duration-300 group-hover:scale-110">
            <Icon className="size-5" />
          </div>
          <div>
            <p className="text-3xl font-extrabold tracking-tight text-white">{value}</p>
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mt-0.5 font-sans">{label}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
