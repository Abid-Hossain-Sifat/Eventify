'use client'

import Link from "next/link"
import { ArrowLeft, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-144px)] max-w-[80%] items-center justify-center py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div 
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(168,85,247,0.15)]"
        >
          <Compass className="size-8" />
        </motion.div>
        
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-primary">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">This page wandered off.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground font-sans">
          We could not find what you were looking for, but there is plenty more to discover.
        </p>
        
        <motion.div 
          className="mt-8 inline-block"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="/">
            <Button className="cursor-pointer">
              <ArrowLeft data-icon="inline-start" />
              Back to home
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </main>
  )
}
