import { COLLABORATION } from '@/content/curriculum'

export function Collaboration() {
  return (
    <div className="mt-16 sm:mt-20">
      <h3 className="max-w-3xl text-2xl sm:text-3xl">In Weeks 21–24, the three studios make one release</h3>
      <p className="mt-2 text-lg text-muted">For example, a commercial AI video song.</p>
      <ol className="mt-7 grid gap-3 lg:grid-cols-[1fr_1fr_1fr_1.15fr] lg:gap-0">
        {COLLABORATION.map(({ studio, title, description, handoff }) => (
          <li
            key={studio}
            className="flex flex-col rounded-lg border border-slate-300 bg-white p-5 lg:rounded-none lg:border-r-0 lg:p-6 lg:first:rounded-l-xl"
          >
            <p className="text-royal">{studio}</p>
            <h4 className="mt-1 text-lg leading-tight font-bold">{title}</h4>
            <p className="mt-2 mb-5 leading-relaxed text-muted">{description}</p>
            <p className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3 font-semibold">
              {handoff}
              <svg viewBox="0 0 20 20" className="size-5 shrink-0 text-royal max-lg:rotate-90" fill="none" aria-hidden="true">
                <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </p>
          </li>
        ))}
        <li className="flex flex-col justify-end rounded-lg bg-royal p-5 text-white lg:rounded-none lg:rounded-r-xl lg:p-6">
          <p className="text-royal-ice">Joint output</p>
          <h4 className="mt-1 text-xl leading-tight font-bold">
            Cross-Studio Audience Collaboration &amp; Multi-Deliverable Campaign Packaging
          </h4>
        </li>
      </ol>
    </div>
  )
}
