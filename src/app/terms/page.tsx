import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Website and sale terms for Apex Steel Works.',
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro="These terms govern use of this website and the purchase of products from Apex Steel Works. Update the placeholders before launch so they match your actual business and fulfilment process."
    >
      <section>
        <h2 className="text-xl font-semibold text-stone-950">Supplier information</h2>
        <p>
          The supplier is {company.name}, a {company.legalStatus} registered in{' '}
          {company.placeOfRegistration} under registration number {company.registrationNumber}.
        </p>
        <p>
          Contact: {company.email} | {company.phone} | {company.physicalAddress}
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Products and pricing</h2>
        <p>
          Product descriptions, dimensions, finishes, stock indicators, and lead times are provided
          to help customers make informed decisions. Pricing shown on the site should include VAT
          where applicable and any delivery charges must be shown before payment.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Orders and payment</h2>
        <p>
          Customers must be able to review the order, correct mistakes, and withdraw before finally
          placing the order. Payment is processed through external redirect-based providers and card
          details are not stored by {company.tradingName}.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Lead times and delivery</h2>
        <p>
          Delivery and collection lead times depend on stock on hand, fabrication workload,
          location, and courier availability. If a variant is out of stock, the site should display
          the fallback lead time set in admin.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Returns and refunds</h2>
        <p>
          The returns process is set out on the Returns page. Custom-cut, made-to-order, or
          fabricated items may have more limited return rights where permitted by law. Damaged,
          defective, or incorrectly supplied goods should be reported as soon as possible.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Disputes</h2>
        <p>
          Customers should contact {company.email} first so we can try to resolve the issue
          directly. If an external ombud, code, or industry body becomes applicable to the business,
          update this page and the contact details before launch.
        </p>
      </section>
    </LegalPage>
  )
}
