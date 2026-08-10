import { ArrowUpRight } from "lucide-react"

const organizers = [
  { name: "Future Labs", events: "24 events", initials: "FL" },
  { name: "Sound & City", events: "18 events", initials: "SC" },
  { name: "Good Company", events: "12 events", initials: "GC" },
  { name: "Design Assembly", events: "31 events", initials: "DA" },
]

export function PopularOrganizers() {
  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">People behind the moments</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">Popular organizers</h2>
        </div>
        <div className="size-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer">
          <ArrowUpRight className="size-5" />
        </div>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {organizers.map((organizer) => (
          <div 
            key={organizer.name} 
            className="flex flex-col gap-4 border border-white/5 bg-white/[0.02] rounded-2xl p-6 transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.05] hover:scale-[1.02] hover:shadow-[0_8px_30px_rgba(168,85,247,0.06)] group cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 font-bold text-primary border border-primary/20 shadow-[0_0_12px_rgba(168,85,247,0.15)] group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {organizer.initials}
              </div>
              <ArrowUpRight className="size-4 text-zinc-600 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white group-hover:text-primary transition-colors">{organizer.name}</h3>
              <p className="mt-1.5 text-xs font-semibold text-zinc-400 uppercase tracking-wider font-sans">{organizer.events}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
