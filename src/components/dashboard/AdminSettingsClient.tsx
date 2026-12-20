'use client'

import React from 'react'
import { Cpu } from 'lucide-react'
import { ProfileSettingsPanel } from '@/components/dashboard/ProfileSettingsPanel'
import { useAuth } from '@/context/AuthContext'

export default function AdminSettingsClient() {
  const { user } = useAuth()

  return (
    <ProfileSettingsPanel
      eyebrow="System Administration"
      heading="Admin Settings"
      subheading="Update your administrator profile details and check platform status."
      cardTitle="Admin Profile"
      roleBadge="Administrator"
      rightSlot={
        <div className="rounded-[20px] border border-[#E8E5DF] bg-white p-6 shadow-[0_2px_10px_rgba(20,18,31,0.03)] space-y-5">
          <div className="flex items-center justify-between border-b border-[#E8E5DF] pb-4">
            <span className="flex items-center gap-2 font-display text-base font-bold text-[#14121F]">
              <Cpu className="size-4.5 text-[#6C3CE9]" aria-hidden="true" />
              Platform Status
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
              Operational
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-[#5C596E]">Active Role</span>
              <span className="font-bold text-[#14121F]">{user?.role || 'ADMIN'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C596E]">Account Email</span>
              <span className="font-semibold text-[#14121F]">{user?.email || 'N/A'}</span>
            </div>
            <div className="flex justify-between border-t border-[#E8E5DF] pt-3">
              <span className="text-[#5C596E]">Currency Display</span>
              <span className="font-bold text-[#6C3CE9]">BDT (৳)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C596E]">Default Timezone</span>
              <span className="font-bold text-[#14121F]">Asia/Dhaka</span>
            </div>
          </div>
        </div>
      }
    />
  )
}

