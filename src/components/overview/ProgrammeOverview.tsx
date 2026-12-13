import Image from 'next/image'
import { PHASES } from '@/content/curriculum'
import { STUDIOS, type StudioId } from '@/content/studios'
import { AudioTrack, TextTrack, VisualTrack } from './Tracks'

const TRACKS: Record<StudioId, React.ReactNode> = {
  visual: <VisualTrack />,
  audio: <AudioTrack />,
  text: <TextTrack />,
}

export function ProgrammeOverview() {
  return (
    <figure className="flex flex-col gap-4 bg-royal-deep p-4 text-white sm:aspect-video sm:gap-5 sm:p-7 lg:p-9">
      <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <span className="text-xl font-bold tracking-tight sm:text-2xl lg:text-3xl">Three studios, one joint release</span>
        <span className="text-sm text-royal-ice sm:text-base">Programme overview, Weeks 1–24</span>
      </figcaption>
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_32%] grid-rows-[auto_minmax(0,1fr)] gap-2 sm:grid-cols-[minmax(0,1fr)_26%] sm:gap-3">
        <ol className="grid grid-cols-5 text-xs text-royal-ice sm:text-sm">
          {PHASES.slice(0, -1).map(({ id, weeks }) => (
            <li key={id} className="border-l border-white/30 pl-1.5">
              <span className="max-sm:sr-only">{weeks}</span>
              <span className="sm:hidden" aria-hidden="true">
                {weeks.replace('Weeks ', '')}
              </span>
            </li>
          ))}
        </ol>
        <p className="border-l border-white/30 pl-1.5 text-xs sm:text-sm">Weeks 21–24</p>
        <div className="grid min-h-60 auto-rows-fr gap-2 sm:min-h-0 sm:gap-3">
          {STUDIOS.map(({ id, name }) => (
            <div key={id} className="flex min-h-0 flex-col overflow-hidden rounded-lg bg-royal-night">
              <span className="bg-white/10 px-2.5 py-1 text-xs font-semibold sm:text-sm">{name}</span>
              <div aria-hidden="true" className="relative min-h-0 flex-1">
                <div className="absolute inset-0 py-1.5">{TRACKS[id]}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="relative overflow-hidden rounded-lg bg-royal">
          <Image src="/media/frame-final.webp" alt="" fill priority sizes="26rem" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-royal p-2.5 sm:p-4">
            <p className="text-sm leading-tight font-bold sm:text-lg">Joint studio release</p>
            <p className="mt-1 hidden text-sm text-royal-ice lg:block">Film, track and launch copy made together</p>
          </div>
        </div>
      </div>
    </figure>
  )
}
