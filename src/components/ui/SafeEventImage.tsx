'use client'

import React, { useState } from 'react'
import Image, { type ImageProps } from 'next/image'
import { FALLBACK_EVENT_IMAGE, isOptimizableImageSrc } from '@/lib/format'

interface SafeEventImageProps extends Omit<ImageProps, 'src'> {
  src?: string | null
  fallbackSrc?: string
}

export function SafeEventImage({
  src,
  fallbackSrc = FALLBACK_EVENT_IMAGE,
  alt,
  ...rest
}: SafeEventImageProps) {
  const [failed, setFailed] = useState(false)

  const resolvedSrc = !failed && src && src.trim() ? src.trim() : fallbackSrc
  const canOptimize = isOptimizableImageSrc(resolvedSrc)

  return (
    <Image
      {...rest}
      src={resolvedSrc}
      alt={alt}
      unoptimized={!canOptimize}
      onError={() => {
        if (!failed) setFailed(true)
      }}
    />
  )
}

