'use client'

import { CalendarDays, MapPin, Star, Users } from "lucide-react"
import { motion, Variants } from "framer-motion"

const stats = [
  { value: "500+", label: "Events hosted", icon: CalendarDays },
  { value: "10K+", label: "Happy attendees", icon: Users },
  { value: "50+", label: "Cities covered", icon: MapPin },
  { value: "4.8", label: "Average rating", icon: Star },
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
  initial: { opacity: 0, y: 15 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
}

export function StatsSection() {
  return (
    <motion.div 
      variants={containerVariants}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true, margin: "-80px" }}
      className="grid grid-cols-2 gap-y-8 gap-x-4 md:flex md:justify-between md:gap-0 w-full"
    >
      {stats.map(({ value, label, icon: Icon }) => (
        <motion.div 
          key={label} 
          variants={itemVariants}
          className="flex items-center gap-4 group justify-center md:justify-start"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(168,85,247,0.1)] transition-transform duration-300 group-hover:scale-110">
            <Icon className="size-5" />
          </div>
          <div>
            <p className="text-3xl font-extrabold tracking-tight text-white">{value}</p>
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mt-0.5 font-sans">{label}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
