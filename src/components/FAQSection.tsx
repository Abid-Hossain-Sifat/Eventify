'use client'

import { motion, Variants } from "framer-motion"

const faqs = [
  ["How do I book an event?", "Choose an event, select Book now, and follow the secure checkout steps. Your confirmation will arrive by email."],
  ["Can I get a refund?", "Refund policies vary by organizer and are shown on each event detail page before you book."],
  ["How can I host an event?", "Create an organizer account from your dashboard, add your event details, and publish when you are ready."],
]

const containerVariants: Variants = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants: Variants = {
  initial: { opacity: 0, x: -15 },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
}

export function FAQSection() {
  return (
    <div className="border border-white/5 bg-white/[0.01] p-8 md:p-12 rounded-3xl grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Need to know</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">Questions, answered.</h2>
        <p className="mt-4 max-w-sm leading-relaxed text-zinc-400 font-sans">
          Everything you need to make your next experience easy from start to finish.
        </p>
      </div>
      <motion.div 
        variants={containerVariants}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-100px" }}
        className="border-t border-white/5"
      >
        {faqs.map(([question, answer]) => (
          <motion.details 
            key={question} 
            variants={itemVariants}
            className="group border-b border-white/5 py-5 font-sans"
          >
            <summary className="cursor-pointer list-none font-semibold text-white hover:text-primary transition-colors marker:hidden flex items-center justify-between">
              <span>{question}</span>
              <span className="text-xl text-primary transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-xl leading-relaxed text-zinc-400 font-sans">{answer}</p>
          </motion.details>
        ))}
      </motion.div>
    </div>
  )
}
