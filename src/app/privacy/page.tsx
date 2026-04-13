import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Privacy Notice',
  description: 'POPIA privacy notice for Apex Steel Works.',
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Notice"
      intro="This notice explains how personal information is collected, used, stored, and shared in connection with this website, guest checkout, customer support, and fulfilment."
    >
      <section>
        <h2 className="text-xl font-semibold text-stone-950">Responsible party</h2>
        <p>
          {company.name} is responsible for the processing of personal information described in this
          notice.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">What we collect</h2>
        <p>
          We may collect names, phone numbers, email addresses, delivery details, order history,
          payment references, and support messages. We do not store full card details.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Why we collect it</h2>
        <p>
          Personal information is used to process orders, arrange delivery or collection, manage
          customer support, issue refunds where needed, keep records for legal and tax purposes, and
          improve store operations.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Who we share it with</h2>
        <p>
          Information may be shared with service providers that help run the store, including
          Supabase, Vercel, payment providers, email providers, and courier partners, but only to
          the extent needed to fulfil the order or operate the site.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Your rights</h2>
        <p>
          You may request access to, correction of, or deletion of personal information where
          applicable. You may also object to certain processing or lodge a complaint with the South
          African Information Regulator if you believe your personal information has been handled
          unlawfully.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Privacy contact</h2>
        <p>
          Information Officer: {company.informationOfficer}
          <br />
          Email: {company.informationOfficerEmail}
        </p>
      </section>
    </LegalPage>
  )
}
