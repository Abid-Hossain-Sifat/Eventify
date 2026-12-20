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
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Summary */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="w-fit" aria-label="Eventify home">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#5C596E]">
              Eventify helps people across Dhaka discover live music, tech talks, workshops, and community gatherings with transparent BDT pricing and instant digital passes.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#14121F]">
              Explore
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#5C596E] hover:text-[#6C3CE9] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Real Categories */}
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#14121F]">
              Categories
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/events?category=${encodeURIComponent(cat.slug)}`}
                    className="text-[#5C596E] hover:text-[#6C3CE9] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dhaka Contact */}
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#14121F]">
              Dhaka Office
            </h2>
            <div className="flex flex-col gap-3 text-sm text-[#5C596E]">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                <span>House 24, Road 11, Banani, Dhaka 1213, Bangladesh</span>
              </p>
              <a
                href="mailto:support@eventify.bd"
                className="flex items-center gap-2.5 hover:text-[#6C3CE9] transition-colors"
              >
                <Mail className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                <span>support@eventify.bd</span>
              </a>
              <a
                href="tel:+8801711000000"
                className="flex items-center gap-2.5 hover:text-[#6C3CE9] transition-colors"
              >
                <Phone className="size-4 shrink-0 text-[#6C3CE9]" aria-hidden="true" />
                <span>+880 1711-000000</span>
              </a>
              <Link
                href="/events"
                className="mt-1 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#6C3CE9] hover:underline"
              >
                Browse upcoming events <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E8E5DF] pt-8 text-xs text-[#5C596E] sm:flex-row">
          <p>© {year} Eventify. All rights reserved.</p>
          <p>Built for event discovery and ticket booking in Dhaka, Bangladesh.</p>
        </div>
      </div>
    </footer>
  )
}
