'use client'

import React, { useState, useSyncExternalStore } from 'react'
import { Bookmark, Check, Share2 } from 'lucide-react'
import { toast } from 'react-toastify'

const SAVED_KEY = 'eventify_saved_events'
const SAVED_EVENT = 'eventify-saved-change'

let cachedIdsRaw: string | null = null
let cachedIds: string[] = []

function subscribeSaved(cb: () => void) {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener(SAVED_EVENT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(SAVED_EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}

function getSavedSnapshot(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(SAVED_KEY)
    if (raw === cachedIdsRaw) return cachedIds
    cachedIdsRaw = raw
    cachedIds = raw ? (JSON.parse(raw) as string[]) : []
    return cachedIds
  } catch {
    return []
  }
}

const emptyIds: string[] = []
function getSavedServerSnapshot(): string[] {
  return emptyIds
}

export default function EventActionsBar({
  eventId,
  eventTitle,
}: {
  eventId: string
  eventTitle: string
}) {
  const [copied, setCopied] = useState(false)
  const savedIds = useSyncExternalStore(
    subscribeSaved,
    getSavedSnapshot,
    getSavedServerSnapshot
  )
  const isSaved = savedIds.includes(eventId)

  const handleToggleSave = () => {
    try {
      const next = isSaved
        ? savedIds.filter((id) => id !== eventId)
        : [...savedIds, eventId]
      const serialized = JSON.stringify(next)
      cachedIdsRaw = serialized
      cachedIds = next
      window.localStorage.setItem(SAVED_KEY, serialized)
      window.dispatchEvent(new Event(SAVED_EVENT))
      toast.success(isSaved ? 'Removed from saved events.' : 'Saved to your shortlist.')
    } catch {
      toast.error('Could not save preference.')
    }
  }

  const handleShare = async () => {
    const shareUrl = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({
          title: eventTitle,
          text: `Check out ${eventTitle} on Eventify`,
          url: shareUrl,
        })
        return
      }
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      toast.success('Event link copied to clipboard.')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // User cancelled native share or clipboard unavailable
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleToggleSave}
        aria-pressed={isSaved}
        aria-label={isSaved ? 'Remove event from saved' : 'Save event'}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:min-h-0 ${
          isSaved
            ? 'border-[#6C3CE9]/40 bg-[#6C3CE9]/10 text-[#6C3CE9]'
            : 'border-[#E8E5DF] bg-white text-[#14121F] hover:bg-[#F3F1EC]'
        }`}
      >
        <Bookmark
          className={`size-4 ${isSaved ? 'fill-[#6C3CE9] text-[#6C3CE9]' : ''}`}
          aria-hidden="true"
        />
        <span>{isSaved ? 'Saved' : 'Save'}</span>
      </button>

      <button
        type="button"
        onClick={handleShare}
        aria-label="Share event link"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E8E5DF] bg-white px-3.5 py-2 text-xs font-semibold text-[#14121F] hover:bg-[#F3F1EC] transition-colors sm:min-h-0"
      >
        {copied ? (
          <Check className="size-4 text-emerald-600" aria-hidden="true" />
        ) : (
          <Share2 className="size-4" aria-hidden="true" />
        )}
        <span>{copied ? 'Copied' : 'Share'}</span>
      </button>
    </div>
  )
}

