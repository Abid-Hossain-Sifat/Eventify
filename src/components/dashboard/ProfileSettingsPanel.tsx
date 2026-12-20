'use client'

import React, { useState } from 'react'
import { Save, Upload, User as UserIcon, ShieldCheck } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { SafeEventImage } from '@/components/ui/SafeEventImage'
import { useAuth } from '@/context/AuthContext'
import { updateUser } from '@/lib/data'
import { compressImage } from '@/lib/compressImage'
import type { User } from '@/lib/types'

interface ProfileSettingsPanelProps {
  eyebrow: string
  heading: string
  subheading: string
  cardTitle: string
  roleBadge: string
  rightSlot?: React.ReactNode
}

export function ProfileSettingsPanel(props: ProfileSettingsPanelProps) {
  const { user, refreshUser } = useAuth()
  const formKey = `${user?.id ?? 'guest'}-${user?.name ?? ''}-${user?.email ?? ''}-${user?.profileImage ?? ''}`
  return (
    <ProfileSettingsForm
      key={formKey}
      user={user}
      refreshUser={refreshUser}
      {...props}
    />
  )
}

function ProfileSettingsForm({
  user,
  refreshUser,
  eyebrow,
  heading,
  subheading,
  cardTitle,
  roleBadge,
  rightSlot,
}: ProfileSettingsPanelProps & {
  user: User | null
  refreshUser: () => Promise<void>
}) {
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [avatarUrl, setAvatarUrl] = useState(user?.profileImage || '')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const compressedFile = await compressImage(file)
      const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY
      if (!imgbbKey) {
        toast.error('Image upload service key is missing.')
        return
      }

      const formData = new FormData()
      formData.append('image', compressedFile)

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_IMGBB_API_URL}?key=${imgbbKey}`,
        { method: 'POST', body: formData }
      )
      const result = await response.json()
      if (!result?.success) {
        throw new Error(result?.error?.message || 'Upload failed')
      }

      setAvatarUrl(result.data.url)
      toast.success('Profile photo uploaded. Click Save Changes to persist.')
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to upload image.'
      toast.error(msg)
    } finally {
      setUploading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    const nextErrors: { name?: string; email?: string } = {}
    if (!name.trim()) nextErrors.name = 'Name cannot be empty.'
    if (!email.trim()) nextErrors.email = 'Email address is required.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSaving(true)
    try {
      const res = await updateUser(user.id, {
        name: name.trim(),
        email: email.trim(),
        profileImage: avatarUrl || null,
      })

      if (res?.success) {
        toast.success('Profile updated successfully.')
        await refreshUser()
      } else {
        toast.error(res?.message || 'Failed to update profile.')
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error updating profile.'
      toast.error(msg)
    } finally {
      setSaving(false)
    }
  }

  const initials =
    name
      ?.split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'U'

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6C3CE9]">
          {eyebrow}
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#14121F]">
          {heading}
        </h1>
        <p className="mt-1.5 text-sm text-[#5C596E]">{subheading}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] items-start">
        <div className="rounded-[20px] border border-[#E8E5DF] bg-white p-6 shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
          <div className="border-b border-[#E8E5DF] pb-4 mb-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#14121F]">
              <UserIcon className="size-5 text-[#6C3CE9]" aria-hidden="true" />
              {cardTitle}
            </h2>
          </div>

          <form onSubmit={handleSave} noValidate className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                  }}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="profile-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]"
                >
                  Contact Email
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                  }}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-3.5 text-sm text-[#14121F] outline-none focus:border-[#6C3CE9] focus:bg-white transition-colors"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C596E]">
                Profile Photo
              </span>
              <div className="mt-2 flex flex-wrap items-center gap-4">
                <div className="relative flex size-16 items-center justify-center overflow-hidden rounded-full border border-[#E8E5DF] bg-[#F3F1EC] font-display text-lg font-extrabold text-[#6C3CE9]">
                  {avatarUrl ? (
                    <SafeEventImage
                      src={avatarUrl}
                      alt={name || 'Profile avatar'}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E8E5DF] bg-[#FAF9F7] px-4 py-2.5 text-xs font-semibold text-[#14121F] hover:bg-[#F3F1EC] transition-colors">
                  <Upload className="size-4 text-[#6C3CE9]" aria-hidden="true" />
                  <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploading}
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                </label>

                {avatarUrl && (
                  <button
                    type="button"
                    onClick={() => setAvatarUrl('')}
                    className="text-xs font-semibold text-[#5C596E] hover:text-red-600"
                  >
                    Remove photo
                  </button>
                )}
              </div>
            </div>

            <div className="flex justify-end border-t border-[#E8E5DF] pt-4">
              <Button type="submit" disabled={saving || uploading}>
                <Save className="size-4" aria-hidden="true" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </div>

        {rightSlot || (
          <div className="rounded-[20px] border border-[#E8E5DF] bg-white p-6 text-center shadow-[0_2px_10px_rgba(20,18,31,0.03)]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5C596E]">
              Profile Preview
            </p>
            <div className="mx-auto mt-5 relative flex size-20 items-center justify-center overflow-hidden rounded-full bg-[#6C3CE9] font-display text-2xl font-extrabold text-white shadow-sm">
              {avatarUrl ? (
                <SafeEventImage
                  src={avatarUrl}
                  alt={name || 'Profile avatar'}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                initials
              )}
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-[#14121F]">
              {name || 'Member'}
            </h3>
            <p className="mt-1 text-xs text-[#5C596E]">{email}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#6C3CE9]/10 px-3 py-1 text-xs font-bold text-[#6C3CE9]">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              {roleBadge}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
