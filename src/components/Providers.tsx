'use client'

import React from 'react'
import { MotionConfig } from 'framer-motion'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from '@/context/AuthContext'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        {children}
        <ToastContainer
          position="top-right"
          autoClose={3500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          toastClassName="!bg-white !border !border-[#E8E5DF] !text-[#14121F] !rounded-2xl !shadow-[0_12px_32px_-8px_rgba(20,18,31,0.14)] !font-sans [&_div]:!text-sm [&_div]:!text-[#14121F]"
          progressClassName="!bg-[#6C3CE9]"
        />
      </AuthProvider>
    </MotionConfig>
  )
}

