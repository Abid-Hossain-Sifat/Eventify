import React from 'react'
import { Ticket } from 'lucide-react'
import { cn } from '@/lib/utils'

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span className="flex size-9 items-center justify-center rounded-xl bg-[#6C3CE9] text-white shadow-[0_4px_12px_rgba(108,60,233,0.28)]">
        <Ticket className="size-4.5" aria-hidden="true" />
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight text-[#14121F]">
        eventify<span className="text-[#FF6B4A]">.</span>
      </span>
    </span>
  )
}

