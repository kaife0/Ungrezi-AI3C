import { WEEKLY_RHYTHM } from '@/content/curriculum'

export function WeeklyRhythm() {
  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <h3 className="text-2xl">Every week has the same rhythm</h3>
        <p className="mt-2 text-muted">Plan for about 8–12 hours a week, including your own studio work.</p>
      </div>
      <ol className="grid gap-x-6 gap-y-4 sm:grid-cols-3 lg:col-span-8">
        {WEEKLY_RHYTHM.map(({ session, title }) => (
          <li key={session} className="border-t-3 border-royal pt-3">
            <p className="text-muted">{session}, 90 minutes</p>
            <p className="text-lg font-bold">{title}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
