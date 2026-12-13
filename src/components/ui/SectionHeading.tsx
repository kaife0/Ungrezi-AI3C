type Props = { title: string; children?: React.ReactNode }

export function SectionHeading({ title, children }: Props) {
  return (
    <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
      <h2 className="text-3xl leading-[1.08] sm:text-4xl lg:col-span-7 lg:text-[2.875rem]">{title}</h2>
      {children && <p className="max-w-prose text-base leading-relaxed text-muted lg:col-span-5 lg:text-lg">{children}</p>}
    </div>
  )
}
