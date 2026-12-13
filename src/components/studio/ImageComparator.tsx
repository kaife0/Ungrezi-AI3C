'use client'

import Image from 'next/image'
import { useState } from 'react'

export function ImageComparator() {
  const [position, setPosition] = useState(50)

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg select-none has-focus-visible:ring-4 has-focus-visible:ring-royal-sky">
      <Image src="/media/frame-final.webp" alt="Finished frame: a blue speaker on wet rock beside the sea at dusk" fill sizes="44rem" className="object-cover" />
      <Image
        src="/media/frame-storyboard.webp"
        alt="Storyboard: the same shot drawn in pencil"
        fill
        sizes="44rem"
        className="object-cover"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      <span className="absolute bottom-3 left-3 rounded bg-white px-2 py-1 text-sm font-semibold text-ink">Storyboard</span>
      <span className="absolute right-3 bottom-3 rounded bg-royal px-2 py-1 text-sm font-semibold text-white">Finished frame</span>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${position}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-royal text-white ring-2 ring-white">
          <svg viewBox="0 0 24 24" className="size-6" fill="none">
            <path d="m8 7-5 5 5 5m8-10 5 5-5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Compare the storyboard with the finished frame"
        aria-valuetext={`${position}% storyboard`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  )
}
