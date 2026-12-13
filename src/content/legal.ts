import { SITE_CONFIG } from '@/config/site'

const { legalName, cin, registeredAddress, admissionsEmail, grievanceEmail } = SITE_CONFIG.company

export type Policy = { title: string; summary: string; sections: { heading: string; body: string }[] }

export const TERMS: Policy = {
  title: 'Terms of Service',
  summary: 'The terms that apply to this website and the Ungrezi AI3C programme.',
  sections: [
    {
      heading: 'Operator & Programme Scope',
      body: `This website (ai3c.ungrezi.in) is operated by ${legalName} (CIN: ${cin}), ${registeredAddress}. Ungrezi AI3C is a 24-week (72 live sessions) mentor-led educational coaching programme conducted via Google Meet and Google Drive.`,
    },
    {
      heading: 'Eligibility & Technical Requirements',
      body: "Cohorts are capped at 5 learners per studio pod. Learners must have a working laptop/desktop computer and reliable broadband internet for the duration of the programme; mobile-only participation is not supported. Learners are responsible for maintaining their own third-party AI tool subscriptions (~₹800–₹1,500/month indicative spend) in compliance with each provider's terms.",
    },
    {
      heading: 'No Guaranteed Commercial Outcomes',
      body: 'Ungrezi provides structured live instruction, workflow frameworks, and portfolio review. Enrolment does not guarantee financial earnings, brand sponsorships, audience size, virality, or employment placement. Results depend on individual effort, consistency, and market conditions.',
    },
    {
      heading: 'Enrolment Plans & Agreements',
      body: 'Admission is subject to academic qualification. Standard Enrolment (₹90,000 + 18% GST = ₹1,06,200) carries 0% programme revenue share payable to Ungrezi. Creator Partnership (₹45,000 + 18% GST = ₹53,100) is governed by a separate written Creator Partnership Agreement executed prior to tuition payment, defining covered channels, exclusions (such as independent freelance work and employment salary), reporting, and the ₹3,00,000 or 24-month cap.',
    },
    {
      heading: 'Governing Law',
      body: 'These Terms are governed by the laws of India, with exclusive jurisdiction vested in the courts at Jaipur, Rajasthan.',
    },
  ],
}

export const PRIVACY: Policy = {
  title: 'Privacy Policy',
  summary: 'What we collect from applicants, why we need it and how to reach us about it.',
  sections: [
    {
      heading: 'Data Minimisation',
      body: `${legalName} collects only personal information strictly necessary to deliver the AI3C Creator Readiness Workshop, assess cohort eligibility, issue GST invoices, and provide learner support—specifically Name, Mobile/WhatsApp number, Email address, Preferred Studio, Device/Internet readiness, Weekly availability, and campaign attribution parameters (UTM tags).`,
    },
    {
      heading: 'Purpose & Third-Party Processors',
      body: 'Submitted records are processed through our authorized form handler, payment gateway (Razorpay), scheduling tool (Cal.com), and Google Workspace tools strictly for admissions and programme delivery. We do not sell or rent applicant data to third parties.',
    },
    {
      heading: 'Consent & Retention',
      body: `Transactional workshop and admissions communications are sent based on your form submission. Optional WhatsApp reminders are sent only upon explicit opt-in. To inspect, correct, or request deletion of your admissions data, contact ${admissionsEmail} or our Grievance Officer at ${grievanceEmail}.`,
    },
  ],
}

export const REFUND: Policy = {
  title: 'Refund & Cancellation Policy',
  summary: 'How refunds work for the ₹149 workshop and for cohort tuition.',
  sections: [
    {
      heading: '₹149 AI3C Creator Readiness Workshop',
      body: `The ₹149 registration fee covers admission to the scheduled 90-minute live readiness workshop and is non-refundable once the session link is issued, except where Ungrezi cancels or reschedules the session without offering an alternative slot. One complimentary reschedule may be requested at least 24 hours before the scheduled workshop by writing to ${admissionsEmail}.`,
    },
    {
      heading: 'Full Cohort Tuition',
      body: 'Refunds and cancellations for full 24-week cohort tuition (Plan A or Plan B) are governed strictly by the written refund and cooling-off clauses set out in the Student Enrolment Agreement executed prior to payment.',
    },
    {
      heading: 'Refund Processing Timeline',
      body: `Where a refund is approved in writing by ${legalName}, the approved amount is initiated to the original payment method within an expected bank processing timeline of 5–7 business days.`,
    },
  ],
}

export const ACCEPTABLE_USE: Policy = {
  title: 'Acceptable Use & Content Safety Policy',
  summary: 'What learners may not create, share or submit in the programme.',
  sections: [
    {
      heading: 'Prohibited Content',
      body: 'All learners and participants are strictly prohibited from using programme workflows, shared drives, or sessions to create, generate, submit, or distribute sexually explicit, pornographic, or obscene material prohibited under Sections 67 and 67A of the Information Technology Act, 2000 and Section 294 of the Bharatiya Nyaya Sanhita (BNS), 2023.',
    },
    {
      heading: 'Prohibition on Deepfakes, Impersonation & Infringement',
      body: "Non-consensual intimate imagery, sexual content involving minors, unauthorized cloning or impersonation of any real person's face, likeness, or voice, deceptive synthetic media, and copyright or trademark infringement are strictly prohibited.",
    },
    {
      heading: 'Enforcement',
      body: 'Any breach of this policy results in immediate termination of cohort access without refund and mandatory reporting to statutory law-enforcement authorities where required under Indian law.',
    },
  ],
}
