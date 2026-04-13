import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact and company details for Apex Steel Works.',
}

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact Us"
      intro="Use this page for quotes, order updates, delivery questions, returns, legal notices, and privacy requests."
    >
      <section>
        <h2 className="text-xl font-semibold text-stone-950">Business details</h2>
        <dl className="mt-4 space-y-3">
          <div>
            <dt className="font-medium text-stone-900">Full legal name</dt>
            <dd>{company.name}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-900">Legal status</dt>
            <dd>{company.legalStatus}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-900">Registration number</dt>
            <dd>{company.registrationNumber}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-900">Place of registration</dt>
            <dd>{company.placeOfRegistration}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-900">Directors / office bearers</dt>
            <dd>{company.directors}</dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Customer contact</h2>
        <dl className="mt-4 space-y-3">
          <div>
            <dt className="font-medium text-stone-900">Email</dt>
            <dd>{company.email}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-900">Phone</dt>
            <dd>{company.phone}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-900">Support hours</dt>
            <dd>{company.supportHours}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-900">Physical address</dt>
            <dd>{company.physicalAddress}</dd>
          </div>
          <div>
            <dt className="font-medium text-stone-900">Address for legal service</dt>
            <dd>{company.serviceAddress}</dd>
          </div>
        </dl>
      </section>
    </LegalPage>
  )
}
