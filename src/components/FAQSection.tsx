'use client'

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'How do I reserve or book tickets on Eventify?',
    answer:
      'Pick any upcoming event, choose how many seats you need on the event detail page, and click Reserve. Your digital pass and booking ID appear immediately inside your Attendee Dashboard.',
  },
  {
    question: 'How are ticket prices displayed and handled?',
    answer:
      'All ticket prices are listed in Bangladeshi Taka (৳ BDT). Free community events are clearly labeled as Free with zero checkout charges.',
  },
  {
    question: 'Can I cancel a booking if my plans change?',
    answer:
      'Yes. You can cancel active reservations directly from your Booking History in the Attendee Dashboard. Cancelling restores your seats back to the event availability pool right away.',
  },
  {
    question: 'How can I host and sell tickets for my own event in Dhaka?',
    answer:
      'Create a free account and select the Organizer role during registration. Once logged in, head to your Organizer Dashboard to publish events, track ticket sales, and manage attendees.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="grid grid-cols-1 gap-8 rounded-[24px] border border-[#E8E5DF] bg-white p-5 sm:gap-10 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:p-12 shadow-[0_4px_20px_-8px_rgba(20,18,31,0.06)]">
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
          Need to know
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14121F] sm:text-4xl">
          Questions, answered.
        </h2>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C596E] sm:text-base">
          Everything you need to discover events, reserve passes, or host your own gathering across Dhaka.
        </p>
      </div>

      <div className="min-w-0 divide-y divide-[#E8E5DF] border-t border-[#E8E5DF] pt-2 lg:border-t-0 lg:pt-0">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx
          const panelId = `faq-panel-${idx}`
          const buttonId = `faq-trigger-${idx}`
          return (
            <div key={item.question} className="py-4 first:pt-0 last:pb-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[44px] w-full items-center justify-between gap-4 py-1 text-left font-display text-base font-bold text-[#14121F] hover:text-[#6C3CE9] transition-colors"
              >
                <span className="min-w-0 break-words">{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'size-5 shrink-0 text-[#6C3CE9] transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="mt-2 pr-2 text-sm leading-relaxed text-[#5C596E] sm:pr-6"
              >
                {item.answer}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
