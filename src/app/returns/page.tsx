import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'
import { company } from '@/lib/company'

export const metadata: Metadata = {
  title: 'Returns and Refunds',
  description: 'Returns, exchange, and refund policy for Apex Steel Works.',
}

export default function ReturnsPage() {
  return (
    <LegalPage
      title="Returns and Refunds"
      intro="This page sets out the basic return, exchange, and refund process for guest checkout customers. Adjust the timing and exclusions so they match your actual business process before launch."
    >
      <section>
        <h2 className="text-xl font-semibold text-stone-950">Report issues quickly</h2>
        <p>
          If goods arrive damaged, defective, incomplete, or different from the order, contact us
          at {company.returnsEmail} as soon as possible with the order number, photos, and a short
          explanation.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Standard items</h2>
        <p>
          Unused standard items may be accepted for return subject to inspection, reasonable return
          conditions, and any direct return costs where permitted by law.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Custom or fabricated items</h2>
        <p>
          Custom-cut, fabricated, coated, or otherwise made-to-order products may not be returnable
          simply because the customer changed their mind. This must be applied fairly and clearly.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Refund method</h2>
        <p>
          Approved refunds should be processed back through the original payment channel where
          possible, or by another lawful method agreed with the customer.
        </p>
      </section>
    </LegalPage>
  )
}
