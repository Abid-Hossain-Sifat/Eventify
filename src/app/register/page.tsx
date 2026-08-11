'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, CalendarDays, User, Mail, Lock, Sparkles, Upload, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { motion, Variants, AnimatePresence } from 'framer-motion'
import { toast } from 'react-toastify'

const MotionImage = motion(Image)

const cardVariants: Variants = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] } 
  }
}

const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.2
    }
  }
}

const staggerItem: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
}

export default function RegisterPage() {
  const router = useRouter()

  // Form states
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState<'USER' | 'ORGANIZER'>('USER')
  
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [tempImage, setTempImage] = useState<string | null>(null)
  
  // Password visibility states
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Status states
  const [loading, setLoading] = useState(false)
  
  // Normalized offsets (fraction of container size)
  const [zoom, setZoom] = useState(1)
  const [xOffsetNormalized, setXOffsetNormalized] = useState(0)
  const [yOffsetNormalized, setYOffsetNormalized] = useState(0)

  // Pixel-based offsets for modal crop container (S = 192)
  const [tempZoom, setTempZoom] = useState(1)
  const [tempX, setTempX] = useState(0)
  const [tempY, setTempY] = useState(0)
  
  const [isEditing, setIsEditing] = useState(false)
  const [aspectRatio, setAspectRatio] = useState(1)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  // Helper to compute bounds to prevent empty black gaps
  const getBounds = (z: number) => {
    const S = 192
    const W = aspectRatio > 1 ? S * aspectRatio : S
    const H = aspectRatio > 1 ? S : S / aspectRatio
    const Wz = W * z
    const Hz = H * z
    return {
      maxX: Math.max(0, (Wz - S) / 2),
      maxY: Math.max(0, (Hz - S) / 2)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setProfileImage(url)
      setZoom(1)
      setXOffsetNormalized(0)
      setYOffsetNormalized(0)
      setAspectRatio(1)
    }
  }

  const uploadImageToImgbb = async (file: File): Promise<string | null> => {
    const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY
    if (!imgbbKey) {
      toast.error("IMGBB API key is missing.", { position: "bottom-center" })
      return null
    }

    const formData = new FormData()
    formData.append("image", file)

    try {
      const response = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, {
        method: "POST",
        body: formData,
      })

      const result = await response.json()
      if (!result.success) {
        throw new Error(result.error?.message || "Upload failed")
      }

      return result.data.url
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : String(err)
      console.error("ImgBB upload error:", err)
      toast.error("Avatar upload failed: " + errMsg, { position: "bottom-center" })
      return null
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      toast.error("Full name is required.", { position: "bottom-center" })
      return
    }
    if (!email.trim()) {
      toast.error("Email address is required.", { position: "bottom-center" })
      return
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.", { position: "bottom-center" })
      return
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.", { position: "bottom-center" })
      return
    }

    setLoading(true)

    try {
      let profileImageUrl = null

      if (selectedFile) {
        profileImageUrl = await uploadImageToImgbb(selectedFile)
        if (!profileImageUrl) {
          setLoading(false)
          return
        }
      }

      const response = await fetch("http://localhost:5000/api/v1/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          profileImage: profileImageUrl,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Registration failed")
      }

      toast.success("Account created successfully! Redirecting...", { position: "bottom-center" })
      
      if (data.data?.token) {
        localStorage.setItem("token", data.data.token)
        localStorage.setItem("user", JSON.stringify(data.data.user))
      }

      setTimeout(() => {
        router.push("/dashboard")
      }, 1500)
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Something went wrong."
      toast.error(errMsg, { position: "bottom-center" })
    } finally {
      setLoading(false)
    }
  }

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    setAspectRatio(img.naturalWidth / img.naturalHeight)
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX - tempX, y: e.clientY - tempY })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const newX = e.clientX - dragStart.x
    const newY = e.clientY - dragStart.y
    const { maxX, maxY } = getBounds(tempZoom)
    setTempX(Math.max(-maxX, Math.min(maxX, newX)))
    setTempY(Math.max(-maxY, Math.min(maxY, newY)))
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      setIsDragging(true)
      setDragStart({ x: e.touches[0].clientX - tempX, y: e.touches[0].clientY - tempY })
    }
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || e.touches.length !== 1) return
    const newX = e.touches[0].clientX - dragStart.x
    const newY = e.touches[0].clientY - dragStart.y
    const { maxX, maxY } = getBounds(tempZoom)
    setTempX(Math.max(-maxX, Math.min(maxX, newX)))
    setTempY(Math.max(-maxY, Math.min(maxY, newY)))
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  // Auto-clamp when zoom changes to ensure no black gaps appear
  /* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
  React.useEffect(() => {
    if (!tempImage) return
    const { maxX, maxY } = getBounds(tempZoom)
    setTempX(prev => Math.max(-maxX, Math.min(maxX, prev)))
    setTempY(prev => Math.max(-maxY, Math.min(maxY, prev)))
  }, [tempZoom, aspectRatio, tempImage])
  /* eslint-enable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */

  return (
    <main className="relative min-h-[calc(100vh-280px)] w-full flex items-center justify-center py-12 px-4 sm:px-6 md:px-8">
      {/* Soft background glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.12),transparent_50%)] -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(236,72,153,0.06),transparent_50%)] -z-10" />

      {/* Main card */}
      <motion.div 
        variants={cardVariants}
        initial="initial"
        animate="animate"
        className="max-w-5xl w-full grid md:grid-cols-2 rounded-3xl border border-white/5 bg-[#0c0a1a]/80 backdrop-blur-xl overflow-hidden shadow-2xl min-h-[650px]"
      >
        
        {/* Left Column: Form Panel */}
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="w-full"
          >
            <motion.div variants={staggerItem} className="mb-6">
              <Link href="/" className="group inline-flex items-center gap-2 font-semibold tracking-tight mb-4">
                <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-fuchsia-500 text-primary-foreground shadow-[0_0_12px_rgba(168,85,247,0.4)]">
                  <CalendarDays className="size-4" />
                </span>
                <span className="text-lg font-bold bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                  eventify<span className="text-primary">.</span>
                </span>
              </Link>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Create account</h1>
              <p className="mt-1 text-sm text-zinc-400 font-sans">Find your next favorite experience.</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">

              {/* Role Toggle Pill Buttons */}
              <motion.div variants={staggerItem} className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">I am joining as</span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-white/5 border border-white/5 rounded-xl font-sans mt-0.5">
                  {['Attendee', 'Organizer'].map((roleName) => {
                    const roleVal = roleName === 'Attendee' ? 'USER' : 'ORGANIZER'
                    return (
                      <label
                        key={roleName}
                        className="flex cursor-pointer items-center justify-center py-2 px-3 rounded-lg text-xs font-semibold transition-all border border-transparent text-zinc-400 hover:text-white has-[:checked]:bg-primary has-[:checked]:text-white has-[:checked]:shadow-sm"
                      >
                        <input
                          type="radio"
                          name="role"
                          checked={role === roleVal}
                          onChange={() => setRole(roleVal)}
                          className="sr-only"
                        />
                        {roleName}
                      </label>
                    )
                  })}
                </div>
              </motion.div>

              {/* Profile Image Uploader */}
              <motion.div variants={staggerItem} className="flex flex-col items-center gap-2 my-2">
                <div className="relative group">
                  <div className="size-20 rounded-full border-2 border-dashed border-white/10 bg-white/5 flex items-center justify-center overflow-hidden hover:border-primary/30 transition-all select-none relative">
                    {profileImage ? (
                      <img 
                        src={profileImage} 
                        alt="Profile Preview" 
                        onLoad={handleImageLoad}
                        className="absolute pointer-events-none"
                        style={{
                          maxWidth: 'none',
                          maxHeight: 'none',
                          width: aspectRatio > 1 ? 'auto' : '100%',
                          height: aspectRatio > 1 ? '100%' : 'auto',
                          minWidth: '100%',
                          minHeight: '100%',
                          left: '50%',
                          top: '50%',
                          transform: `translate(-50%, -50%) scale(${zoom}) translate(${xOffsetNormalized * 80}px, ${yOffsetNormalized * 80}px)`
                        }}
                      />
                    ) : (
                      <User className="size-8 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
                    )}
                  </div>
                  <label className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-primary text-white border-2 border-[#0c0a1a] cursor-pointer hover:scale-105 transition-transform shadow-md">
                    <Upload className="size-3.5" />
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageChange}
                      className="sr-only" 
                    />
                  </label>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Upload Profile Photo</span>
                {profileImage && (
                  <Button 
                    type="button"
                    onClick={() => {
                      setTempImage(profileImage)
                      setTempZoom(zoom)
                      setTempX(xOffsetNormalized * 192)
                      setTempY(yOffsetNormalized * 192)
                      setIsEditing(true)
                    }}
                    className="text-[10px] h-7 font-bold px-3 py-1 rounded-full border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.25)] flex items-center gap-1 cursor-pointer mt-2"
                  >
                    <Sparkles className="size-3 text-primary animate-pulse" /> Reposition Photo
                  </Button>
                )}
              </motion.div>

              <motion.label variants={staggerItem} className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Full Name
                <div className="relative flex items-center mt-1">
                  <User className="absolute left-3.5 size-4 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                  />
                </div>
              </motion.label>

              <motion.label variants={staggerItem} className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Email Address
                <div className="relative flex items-center mt-1">
                  <Mail className="absolute left-3.5 size-4 text-zinc-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                  />
                </div>
              </motion.label>

              <motion.div variants={staggerItem} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Password
                  <div className="relative flex items-center mt-1">
                    <Lock className="absolute left-3.5 size-4 text-zinc-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-10 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 text-zinc-500 hover:text-zinc-300 focus:outline-none cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </label>

                <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Confirm Password
                  <div className="relative flex items-center mt-1">
                    <Lock className="absolute left-3.5 size-4 text-zinc-500" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-10 text-sm text-white placeholder-zinc-500 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-sans font-normal"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3.5 text-zinc-500 hover:text-zinc-300 focus:outline-none cursor-pointer"
                    >
                      {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </label>
              </motion.div>

              <motion.div variants={staggerItem} whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: loading ? 1 : 0.98 }}>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="mt-2 w-full relative overflow-hidden bg-gradient-to-r from-primary to-fuchsia-500 font-semibold shadow-[0_4px_20px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:brightness-110 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Creating account...' : (
                    <>Create account <ArrowRight data-icon="inline-end" className="size-4 ml-1" /></>
                  )}
                </Button>
              </motion.div>
            </form>

            <motion.p variants={staggerItem} className="mt-6 text-center text-sm text-zinc-400 font-sans">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-primary hover:text-fuchsia-400 transition-colors">
                Log in
              </Link>
            </motion.p>
          </motion.div>
        </div>

        {/* Right Column: Image Panel (Hidden on mobile) */}
        <div className="hidden md:block relative h-full w-full overflow-hidden select-none border-l border-white/5">
          <MotionImage 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="/images/hero-1.jpg" 
            alt="Festival Crowd" 
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070512]/90 via-black/20 to-transparent" />
          
          {/* Top Badge Pill */}
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute top-6 right-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-white border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
          >
            <Sparkles className="size-3.5 text-primary animate-pulse" />
            <span>Trending Event</span>
          </motion.div>

          {/* Bottom Overlay Caption Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute bottom-6 left-6 right-6 z-20 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <CalendarDays className="size-4 text-primary animate-pulse" />
              <span className="text-sm font-bold text-white">Future Forward Conference</span>
            </div>
            <p className="text-xs text-zinc-300 font-sans leading-relaxed">Join 10k+ tech enthusiasts exploring the next frontier of Web3 and Artificial Intelligence.</p>
          </motion.div>
        </div>

      </motion.div>

      {/* Photo Adjust Modal */}
      <AnimatePresence>
        {isEditing && tempImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditing(false)}
              className="fixed inset-0 bg-black"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md rounded-3xl border border-white/5 bg-[#0c0a1a] p-6 shadow-2xl z-10 space-y-6"
            >
              <div className="text-center space-y-1">
                <h3 className="text-lg font-bold text-white">Adjust Profile Photo</h3>
                <p className="text-[11px] text-zinc-400 font-sans">
                  Drag the image inside the circle to reposition.
                </p>
              </div>
              
              {/* Preview Circle */}
              <div 
                className={`mx-auto size-48 rounded-full border border-white/10 bg-white/5 overflow-hidden relative flex items-center justify-center select-none active:cursor-grabbing ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <img 
                  src={tempImage} 
                  alt="Crop Preview" 
                  className="absolute pointer-events-none"
                  style={{
                    maxWidth: 'none',
                    maxHeight: 'none',
                    width: aspectRatio > 1 ? 'auto' : '100%',
                    height: aspectRatio > 1 ? '100%' : 'auto',
                    minWidth: '100%',
                    minHeight: '100%',
                    left: '50%',
                    top: '50%',
                    transform: `translate(-50%, -50%) scale(${tempZoom}) translate(${tempX}px, ${tempY}px)`
                  }}
                />
                {/* Circular overlay border */}
                <div className="absolute inset-0 rounded-full border-2 border-primary pointer-events-none" />
              </div>

              {/* Sliders */}
              <div className="space-y-4 font-sans text-xs font-semibold uppercase tracking-wider text-zinc-400">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Zoom</span>
                    <span className="text-white">{Math.round(tempZoom * 100)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="3" 
                    step="0.02"
                    value={tempZoom} 
                    onChange={(e) => setTempZoom(parseFloat(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary" 
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button 
                  type="button"
                  onClick={() => setIsEditing(false)}
                  variant="outline" 
                  className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 text-white cursor-pointer font-sans"
                >
                  Cancel
                </Button>
                <Button 
                  type="button"
                  onClick={() => {
                    setProfileImage(tempImage)
                    setZoom(tempZoom)
                    setXOffsetNormalized(tempX / 192)
                    setYOffsetNormalized(tempY / 192)
                    setIsEditing(false)
                  }}
                  className="flex-1 bg-gradient-to-r from-primary to-fuchsia-500 hover:brightness-110 font-sans shadow-lg cursor-pointer"
                >
                  Apply & Save
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  )
}
