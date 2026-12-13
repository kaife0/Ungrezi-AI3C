import { Waveform } from '@/components/ui/Waveform'
import { SITE_CONFIG } from '@/config/site'
import { AUDIO_STEMS } from '@/content/studios'

const { audioSampleUrl } = SITE_CONFIG.integrations

export function AudioSample() {
  return (
    <div className="flex aspect-video flex-col justify-between gap-3 rounded-lg bg-royal-night p-4 sm:p-6">
      <p className="text-base font-semibold sm:text-lg">{audioSampleUrl ? 'Finished studio sample' : 'What goes into a finished track'}</p>
      <div className="min-h-0 flex-1">
        <Waveform bars={56} className="stroke-[3px] sm:stroke-[6px]" />
      </div>
      {audioSampleUrl && <audio controls preload="none" src={audioSampleUrl} aria-label="Finished studio sample" className="w-full" />}
      <ul className="grid grid-cols-3 gap-3 text-sm leading-tight text-royal-ice sm:text-base">
        {AUDIO_STEMS.map((stem) => (
          <li key={stem} className="border-t border-royal-sky pt-2">
            {stem}
          </li>
        ))}
      </ul>
    </div>
  )
}
