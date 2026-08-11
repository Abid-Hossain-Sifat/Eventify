import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './globals.css'

import { AuthProvider } from '@/context/AuthContext'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' })

export const metadata: Metadata = {
  title: 'Eventify — Find your next favorite thing',
  description: 'Discover events and make memories that last a lifetime.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${space.variable} font-sans min-h-screen flex flex-col`}>
        <AuthProvider>
          <Header />
          <div className="flex-1">
            {children}
          </div>
          <Footer />
          <ToastContainer 
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
            toastClassName="!bg-[#0c0a1a]/95 !backdrop-blur-md !border !border-primary/30 !text-white !rounded-2xl !shadow-[0_8px_32px_rgba(168,85,247,0.15)] !font-sans [&_div]:!text-sm [&_div]:!text-zinc-200"
            progressClassName="!bg-gradient-to-r !from-primary !to-fuchsia-500"
          />
        </AuthProvider>
      </body>
    </html>
  )
}
