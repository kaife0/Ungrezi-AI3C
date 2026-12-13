import type { ComponentProps, ReactNode } from 'react'

const CONTROL =
  'min-h-12 w-full rounded-lg border border-slate-400 bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-slate-500 aria-invalid:border-red-700'

type FieldProps = { name: string; label: string; error?: string }
export type Option = readonly [value: string, label: string]

const control = ({ name, error }: FieldProps) => ({
  id: `field-${name}`,
  name,
  className: CONTROL,
  'aria-invalid': Boolean(error),
  'aria-describedby': error ? `error-${name}` : undefined,
})

export function FieldError({ name, error }: Pick<FieldProps, 'name' | 'error'>) {
  if (!error) return null
  return (
    <p id={`error-${name}`} className="mt-1.5 text-sm font-medium text-red-700">
      {error}
    </p>
  )
}

function FieldShell({ name, label, error, children }: FieldProps & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`field-${name}`} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children}
      <FieldError name={name} error={error} />
    </div>
  )
}

export function TextField({ name, label, error, ...rest }: FieldProps & ComponentProps<'input'>) {
  const field = { name, label, error }
  return (
    <FieldShell {...field}>
      <input {...control(field)} {...rest} />
    </FieldShell>
  )
}

export function TextArea({ name, label, error, ...rest }: FieldProps & ComponentProps<'textarea'>) {
  const field = { name, label, error }
  return (
    <FieldShell {...field}>
      <textarea rows={3} {...control(field)} {...rest} />
    </FieldShell>
  )
}

type SelectProps = FieldProps & ComponentProps<'select'> & { options: readonly Option[]; placeholder?: string }

export function SelectField({ name, label, error, options, placeholder, ...rest }: SelectProps) {
  const field = { name, label, error }
  return (
    <FieldShell {...field}>
      <select {...control(field)} {...rest}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </FieldShell>
  )
}
