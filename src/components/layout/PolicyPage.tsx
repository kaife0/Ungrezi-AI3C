import type { Policy } from '@/content/legal'

export function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <article>
      <h1 className="text-4xl leading-[1.05] sm:text-5xl">{policy.title}</h1>
      <p className="mt-4 text-lg text-muted">{policy.summary}</p>
      <ol className="mt-10 space-y-9">
        {policy.sections.map(({ heading, body }, index) => (
          <li key={heading}>
            <h2 className="text-xl sm:text-2xl">
              {index + 1}. {heading}
            </h2>
            <p className="mt-2 text-lg leading-relaxed">{body}</p>
          </li>
        ))}
      </ol>
    </article>
  )
}
