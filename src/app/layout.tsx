import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Providers } from '@/components/Providers'
import { fetchCategoriesServer, fetchEventsServer, SEEDED_CATEGORIES_FALLBACK } from '@/lib/server-api'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Eventify — Discover & Book Experiences in Dhaka',
    template: '%s | Eventify',
  },
  description:
    'Discover curated concerts, tech conferences, workshops, and cultural experiences across Dhaka, Bangladesh. Reserve seats transparently in BDT.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Eventify',
    title: 'Eventify — Discover & Book Experiences in Dhaka',
    description:
      'Discover curated concerts, tech conferences, workshops, and cultural experiences across Dhaka, Bangladesh.',
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [catsRes, eventsRes] = await Promise.all([
    fetchCategoriesServer(60),
    fetchEventsServer({ page: 1, limit: 100 }, 60),
  ])

  const liveCategories = catsRes.categories.length > 0 ? catsRes.categories : SEEDED_CATEGORIES_FALLBACK
  const activeSlugs = new Set(
    eventsRes.events.map((ev) => ev.category?.slug).filter((slug): slug is string => Boolean(slug))
  )

  const footerCategories =
    activeSlugs.size > 0
      ? liveCategories.filter((cat) => activeSlugs.has(cat.slug)).slice(0, 6)
      : liveCategories.slice(0, 6)

  return (
    <html lang="en" className="bg-[#FAF9F7] text-[#14121F]">
      <body className={`${inter.variable} ${jakarta.variable} font-sans min-h-screen flex flex-col bg-[#FAF9F7] text-[#14121F]`}>
        <Providers>
          <Header />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer categories={footerCategories.length > 0 ? footerCategories : liveCategories.slice(0, 6)} />
        </Providers>
      </body>
    </html>
  )
}
