import nextEnv from '@next/env'

nextEnv.loadEnvConfig(process.cwd(), false)

const { env } = process
const missing = ['NEXT_PUBLIC_RAZORPAY_149_URL', 'NEXT_PUBLIC_GSTIN', 'NEXT_PUBLIC_GRIEVANCE_OFFICER'].filter((key) => !env[key])

if (!env.NEXT_PUBLIC_WEB3FORMS_KEY && !env.NEXT_PUBLIC_FORM_ENDPOINT) missing.push('NEXT_PUBLIC_WEB3FORMS_KEY')

if (missing.length) {
  console.error(`Not ready to launch. Missing:\n- ${missing.join('\n- ')}`)
  process.exit(1)
}
console.log('All required launch values are set.')
