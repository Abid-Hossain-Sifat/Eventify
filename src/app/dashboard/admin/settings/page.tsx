'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Save, ShieldCheck, Cpu, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { updateUser } from '@/lib/data'
import { compressImage } from '@/lib/compressImage'
import { toast } from 'react-toastify'

export default function AdminSettingsPage() {
  const { user, refreshUser } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (user) {
      setName(user.name || '')
      setEmail(user.email || '')
      setAvatarUrl(user.profileImage || '')
    }
  }, [user])

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      // Compress image to max 1200px and 80% JPEG quality
      const compressedFile = await compressImage(file)

      const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY
      if (!imgbbKey) {
        toast.error("IMGBB API key is missing.")
        return
      }

      const formData = new FormData()
      formData.append("image", compressedFile)

      const response = await fetch(`${process.env.NEXT_PUBLIC_IMGBB_API_URL}?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`, {
        method: "POST",
        body: formData,
      })

      const result = await response.json()
      if (!result.success) {
        throw new Error(result.error?.message || "Upload failed")
      }

      setAvatarUrl(result.data.url)
      toast.success("Profile photo uploaded successfully.")
    } catch (err: any) {
      console.error(err)
      toast.error(err.message || "Failed to upload profile photo.")
    } finally {
      setUploading(false)
    }
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    if (!name.trim()) {
      toast.error("Name cannot be empty.")
      return
    }
    if (!email.trim()) {
      toast.error("Email cannot be empty.")
      return
    }

    setSaving(true)
    try {
      const res = await updateUser(user.id, {
        name,
        email,
        profileImage: avatarUrl || null
      })

      if (res?.success) {
        toast.success("Admin profile updated successfully.")
        await refreshUser()
      } else {
        toast.error(res?.message || "Failed to update profile.")
      }
    } catch (err: any) {
      toast.error(err.message || "An error occurred while updating profile.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6 w-full">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">System Config</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Admin Settings</h1>
        <p className="mt-2 text-sm text-zinc-400 font-sans">Configure your administrator profile details and update system security coordinates.</p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_.7fr] items-start w-full">
        {/* Left Column: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/5 bg-[#090714] p-6 space-y-6"
        >
          <div className="border-b border-white/5 pb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="size-5 text-primary" /> Admin Profile Details
            </h2>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-6 font-sans">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Admin Full Name
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Contact Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-normal"
                />
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Profile Logo</span>
              <div className="flex items-center gap-4">
                <div className="relative size-16 rounded-full overflow-hidden border border-white/10 bg-white/5 flex items-center justify-center text-white font-extrabold text-xl">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="size-full object-cover" />
                  ) : (
                    name ? name.charAt(0).toUpperCase() : 'A'
                  )}
                  {uploading && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    </div>
                  )}
                </div>
                <label className="flex items-center gap-2 border border-white/10 hover:bg-white/5 rounded-xl px-4 py-2 text-sm text-zinc-300 font-semibold cursor-pointer transition-colors">
                  <Upload className="size-4 text-primary" />
                  <span>{uploading ? "Compressing & Uploading..." : "Choose Photo"}</span>
                  <input type="file" accept="image/*" disabled={uploading} onChange={handleImageChange} className="sr-only" />
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex justify-end">
              <Button type="submit" disabled={saving || uploading} className="cursor-pointer bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:brightness-110">
                <Save className="size-4 mr-2" /> {saving ? "Saving..." : "Save Config"}
              </Button>
            </div>
          </form>
        </motion.div>

        {/* Right Column: Visual System Health Diagnostics Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="space-y-4"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">System Diagnostics</span>
          
          <div className="rounded-2xl border border-white/5 bg-gradient-to-b from-[#0c0a18] to-[#090714] p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <span className="text-sm font-bold text-white flex items-center gap-1.5">
                <Cpu className="size-4 text-primary animate-pulse" /> Core Server Status
              </span>
              <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 rounded-full px-2 py-0.5">
                Healthy
              </span>
            </div>

            <div className="space-y-4 font-sans text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Active Role</span>
                <span className="text-white font-bold">{user?.role || 'ADMIN'}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Profile Connection</span>
                <span className="text-white font-bold">{user?.email || 'N/A'}</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-4 text-zinc-450">
                <span>Maintenance Mode</span>
                <span className="font-semibold text-emerald-450">INACTIVE</span>
              </div>
              <div className="flex justify-between text-zinc-450">
                <span>Database Connection</span>
                <span className="font-semibold text-emerald-450">ESTABLISHED</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
