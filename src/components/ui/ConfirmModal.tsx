'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Info, HelpCircle } from 'lucide-react'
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
  // Prevent clicks inside the modal from bubbling up and closing it
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal content box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            onClick={handleContentClick}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0c0a1a]/95 p-6 shadow-2xl backdrop-blur-xl z-10"
          >
            {/* Header Icon & Title */}
            <div className="flex items-start gap-4">
              <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${
                type === 'danger'
                  ? 'bg-rose-500/10 text-rose-500'
                  : type === 'warning'
                  ? 'bg-amber-500/10 text-amber-500'
                  : 'bg-primary/10 text-primary'
              }`}>
                {type === 'danger' && <AlertTriangle className="size-6" />}
                {type === 'warning' && <AlertTriangle className="size-6" />}
                {type === 'info' && <Info className="size-6" />}
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-white tracking-tight leading-none">{title}</h3>
                <p className="text-sm text-zinc-405 leading-relaxed font-sans mt-2">{message}</p>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="mt-6 flex items-center justify-end gap-3 font-sans">
              <Button
                variant="outline"
                onClick={onCancel}
                className="border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-pointer text-xs"
              >
                {cancelText}
              </Button>
              <Button
                onClick={() => {
                  onConfirm()
                }}
                className={`text-xs font-semibold cursor-pointer ${
                  type === 'danger'
                    ? 'bg-rose-600 hover:bg-rose-700 text-white hover:brightness-110 shadow-lg shadow-rose-900/30'
                    : type === 'warning'
                    ? 'bg-amber-600 hover:bg-amber-700 text-white hover:brightness-110 shadow-lg shadow-amber-900/30'
                    : 'bg-primary hover:bg-primary/95 text-primary-foreground hover:brightness-110 shadow-lg shadow-primary/30'
                }`}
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
