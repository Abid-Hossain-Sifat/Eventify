'use client'

import React, { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { Ticket, Mail, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'

const emptySubscribe = () => () => {}
function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false)
}

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'All Events', href: '/events' },
  { name: 'Dashboard', href: '/dashboard' },
]

const eventCategories = [
  { name: 'Concerts', href: '/events?category=Concerts' },
  { name: 'Sports', href: '/events?category=Sports' },
  { name: 'Workshops', href: '/events?category=Workshops' },
  { name: 'Conferences', href: '/events?category=Conferences' },
]

export default function Footer() {
  const mounted = useMounted()
  const pathname = usePathname()

  if (pathname.startsWith('/dashboard')) return null

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full border-t border-border bg-card text-card-foreground"
    >
      <div className="mx-auto max-w-[80%] pt-16 pb-8 px-5 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 items-start w-full">
          {/* Logo & Description */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Ticket className="size-5" />
              </span>
              <span className="text-xl">
                eventify<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Discover and book tickets for the best events, concerts, workshops, and sports matches happening in your city.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold tracking-wider text-foreground">Quick Links</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold tracking-wider text-foreground">Categories</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              {eventCategories.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold tracking-wider text-foreground">Stay Connected</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Mail className="size-4 text-primary" /> support@eventify.com
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="size-4 text-primary" /> Riverfront Avenue, Austin, TX
              </span>
            </div>
            <div className="mt-2 flex max-w-sm items-center gap-2 rounded-xl border border-border bg-background p-1">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full bg-transparent px-3 py-1.5 text-xs outline-none"
              />
              <button className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-border/60 pt-8 text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Eventify. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  )
}
