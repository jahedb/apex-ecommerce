import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'PAIA Manual',
  description: 'PAIA and access-to-information page for Apex Steel Works.',
}

export default function PaiaPage() {
  return (
    <LegalPage
      title="PAIA Manual"
      intro="This page is a launch-friendly placeholder for the business’s section 51 private body manual under PAIA. Replace it with a full manual before going live if your legal adviser requires a fuller version for your entity."
    >
      <section>
        <h2 className="text-xl font-semibold text-stone-950">Information officer</h2>
        <p>
          Information Officer: {company.informationOfficer}
          <br />
          Email: {company.informationOfficerEmail}
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">How to request records</h2>
        <p>
          Requests for access to records may be sent to the Information Officer using the
          applicable PAIA request form and enough detail to identify the requested record and the
          right you seek to exercise or protect.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Records we may hold</h2>
        <p>
          We may hold company records, operational records, customer order records, accounting
          records, supplier records, website records, and privacy compliance records.
        </p>
      </section>
    </LegalPage>
  )
}
