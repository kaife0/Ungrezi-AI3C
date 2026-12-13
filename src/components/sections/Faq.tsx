import { FAQS } from '@/content/faqs'

export function Faq() {
  return (
    <section id="faq" className="band bg-canvas">
      <div className="shell grid gap-8 lg:grid-cols-12">
        <h2 className="text-3xl sm:text-4xl lg:col-span-4 lg:text-[2.875rem]">Common questions</h2>
        <div className="border-t border-slate-300 lg:col-span-8">
          {FAQS.map(({ question, answer }, index) => (
            <details key={question} name="faq" open={index === 0} className="group border-b border-slate-300">
              <summary className="flex list-none items-center justify-between gap-4 py-5 text-lg font-semibold sm:text-xl [&::-webkit-details-marker]:hidden">
                {question}
                <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-royal" fill="none" aria-hidden="true">
                  <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M12 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="group-open:hidden" />
                </svg>
              </summary>
              <p className="max-w-prose pb-6 text-lg leading-relaxed text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
