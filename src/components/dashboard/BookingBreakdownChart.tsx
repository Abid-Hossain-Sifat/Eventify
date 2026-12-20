'use client'

import React from 'react'
import { formatAmountBDT } from '@/lib/format'

export interface BreakdownDatum {
  label: string
  value: number
  sublabel?: string
}

export default function BookingBreakdownChart({
  title,
  subtitle,
  items,
}: {
  title: string
  subtitle: string
  items: BreakdownDatum[]
}) {
  const maxVal = Math.max(1, ...items.map((item) => item.value))

  return (
    <div className="rounded-[20px] border border-[#E8E5DF] bg-white p-6 shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-[#14121F]">{title}</h2>
          <p className="text-xs text-[#5C596E]">{subtitle}</p>
        </div>
        <span className="rounded-full bg-[#FAF9F7] border border-[#E8E5DF] px-2.5 py-1 text-[11px] font-semibold text-[#5C596E]">
          BDT (৳)
        </span>
      </div>

      {items.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E8E5DF] bg-[#FAF9F7] py-10 text-center text-xs text-[#5C596E]">
          No revenue data recorded yet.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {items.map((item) => {
            const widthPercent = Math.max(4, Math.round((item.value / maxVal) * 100))
            return (
              <div key={item.label} className="space-y-1.5">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="truncate font-semibold text-[#14121F]">
                    {item.label}
                  </span>
                  <span className="shrink-0 font-bold text-[#14121F]">
                    {formatAmountBDT(item.value)}
                    {item.sublabel ? (
                      <span className="ml-1.5 font-normal text-[#5C596E]">
                        ({item.sublabel})
                      </span>
                    ) : null}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F3F1EC]">
                  <div
                    className="h-full rounded-full bg-[#6C3CE9] transition-all duration-500"
                    style={{ width: `${widthPercent}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

