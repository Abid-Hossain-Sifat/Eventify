'use client'

import { ArrowUpRight } from "lucide-react"
import { motion, Variants } from "framer-motion"

const organizers = [
  { name: "Future Labs", events: "24 events", initials: "FL" },
  { name: "Sound & City", events: "18 events", initials: "SC" },
  { name: "Good Company", events: "12 events", initials: "GC" },
  { name: "Design Assembly", events: "31 events", initials: "DA" },
]

const containerVariants: Variants = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.08
    }
  }
}

const itemVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
}

export function PopularOrganizers() {
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">People behind the moments</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">Popular organizers</h2>
        </div>
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="size-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowUpRight className="size-5" />
        </motion.div>
      </div>
      
      <motion.div 
        variants={containerVariants}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-100px" }}
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {organizers.map((organizer) => (
          <motion.div 
            key={organizer.name} 
            variants={itemVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex flex-col gap-4 border border-white/5 bg-white/[0.02] rounded-2xl p-6 hover:border-primary/30 hover:bg-white/[0.05] hover:shadow-[0_8px_30px_rgba(168,85,247,0.06)] group cursor-pointer"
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
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
