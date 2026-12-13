'use client'

import Image from 'next/image'
import { useState } from 'react'

export function VideoPlayer({ url }: { url: string }) {
  const [isPlaying, setIsPlaying] = useState(false)

  if (isPlaying) {
    return (
      <iframe
        src={`${url}${url.includes('?') ? '&' : '?'}autoplay=1`}
        title="Ungrezi AI3C programme film"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full"
      />
    )
  }

  return (
    <button type="button" onClick={() => setIsPlaying(true)} className="group relative block aspect-video w-full text-white">
      <Image src="/media/frame-final.webp" alt="" fill priority sizes="76rem" className="object-cover" />
      <span className="absolute inset-0 grid place-content-center justify-items-center gap-4 bg-royal-night/45">
        <span className="grid size-20 place-items-center rounded-full bg-royal transition-colors group-hover:bg-royal-hover">
          <svg viewBox="0 0 24 24" className="ml-1 size-9" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="text-lg font-semibold sm:text-2xl">Watch the programme film</span>
      </span>
    </button>
  )
}
