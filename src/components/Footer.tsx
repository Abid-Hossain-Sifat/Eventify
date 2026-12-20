'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'
import { BrandLogo } from '@/components/ui/BrandLogo'
import type { Category } from '@/lib/types'

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'All Events', href: '/events' },
  { name: 'Host an Event', href: '/register' },
  { name: 'Dashboard', href: '/dashboard' },
]

export default function Footer({ categories }: { categories: Category[] }) {
  const pathname = usePathname()

  if (pathname.startsWith('/dashboard')) return null

  const year = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-[#E8E5DF] bg-white text-[#14121F]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          {/* Brand & Summary */}
          <div className="flex min-w-0 flex-col gap-4">
            <Link href="/" className="w-fit" aria-label="Eventify home">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#5C596E]">
              Eventify helps people across Dhaka discover live music, tech talks, workshops, and community gatherings with transparent BDT pricing and instant digital passes.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#14121F]">
              Explore
            </h2>
            <ul className="flex flex-col gap-1 text-sm sm:gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-[#5C596E] hover:text-[#6C3CE9] transition-colors sm:min-h-0"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Real Categories */}
          <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#14121F]">
              Categories
            </h2>
            <ul className="flex flex-col gap-1 text-sm sm:gap-2.5">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/events?category=${encodeURIComponent(cat.slug)}`}
                    className="inline-flex min-h-[44px] items-center text-[#5C596E] hover:text-[#6C3CE9] transition-colors sm:min-h-0"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dhaka Contact */}
          <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#14121F]">
              Dhaka Office
            </h2>
            <div className="flex min-w-0 flex-col gap-2 text-sm text-[#5C596E] sm:gap-3">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                <span className="min-w-0 break-words">House 24, Road 11, Banani, Dhaka 1213, Bangladesh</span>
              </p>
              <a
                href="mailto:support@eventify.bd"
                className="inline-flex min-h-[44px] items-center gap-2.5 break-all hover:text-[#6C3CE9] transition-colors sm:min-h-0"
              >
                <Mail className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                <span>support@eventify.bd</span>
              </a>
              <a
                href="tel:+8801711000000"
                className="inline-flex min-h-[44px] items-center gap-2.5 hover:text-[#6C3CE9] transition-colors sm:min-h-0"
              >
                <Phone className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                <span>+880 1711-000000</span>
              </a>
              <Link
                href="/events"
                className="mt-1 inline-flex min-h-[44px] w-fit items-center gap-1.5 text-xs font-semibold text-[#6C3CE9] hover:underline sm:min-h-0"
              >
                Browse upcoming events <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E8E5DF] pt-8 text-center text-xs text-[#5C596E] sm:mt-12 sm:flex-row sm:text-left">
          <p>© {year} Eventify. All rights reserved.</p>
          <p>Built for event discovery and ticket booking in Dhaka, Bangladesh.</p>
        </div>
      </div>
    </footer>
  )
}
