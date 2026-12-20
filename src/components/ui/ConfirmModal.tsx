'use client'

import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Info, X } from 'lucide-react'
import { Button } from './button'

interface ConfirmModalProps {
  isOpen: boolean
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  type?: 'danger' | 'warning' | 'info'
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'warning',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onCancel])

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-modal-title"
          aria-describedby="confirm-modal-message"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-[#14121F]/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-[20px] border border-[#E8E5DF] bg-white p-6 shadow-[0_24px_60px_-15px_rgba(20,18,31,0.2)]"
          >
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close confirmation dialog"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F] transition-colors"
            >
              <X className="size-4" />
            </button>

            <div className="flex items-start gap-4 pr-6">
              <div
                className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                  type === 'danger'
                    ? 'bg-red-50 text-red-600'
                    : type === 'warning'
                    ? 'bg-amber-50 text-amber-600'
                    : 'bg-[#6C3CE9]/10 text-[#6C3CE9]'
                }`}
              >
                {type === 'info' ? (
                  <Info className="size-5" />
                ) : (
                  <AlertTriangle className="size-5" />
                )}
              </div>

              <div className="space-y-1.5">
                <h3
                  id="confirm-modal-title"
                  className="text-lg font-bold text-[#14121F] leading-snug"
                >
                  {title}
                </h3>
                <p
                  id="confirm-modal-message"
                  className="text-sm text-[#5C596E] leading-relaxed"
                >
                  {message}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <Button variant="outline" size="sm" onClick={onCancel}>
                {cancelText}
              </Button>
              <Button
                size="sm"
                onClick={onConfirm}
                className={
                  type === 'danger'
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-none'
                    : type === 'warning'
                    ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-none'
                    : ''
                }
              >
                {confirmText}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
