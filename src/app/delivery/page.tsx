import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Delivery and Collection',
  description: 'Delivery, courier, and collection information for Apex Steel Works.',
}

export default function DeliveryPage() {
  return (
    <LegalPage
      title="Delivery and Collection"
      intro="This page explains how collection and courier delivery work, including quoted delivery fees and lead time handling."
    >
      <section>
        <h2 className="text-xl font-semibold text-stone-950">Collection</h2>
        <p>
          Customers may choose collection where available. Collection is confirmed only once the
          order is ready and the business has sent collection instructions.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Courier delivery</h2>
        <p>
          Courier rates must be shown before payment. Delivery times depend on destination,
          dimensions, weight, and whether the selected variant is in stock or requires fabrication.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-950">Lead times</h2>
        <p>
          In-stock items should show availability now. If a customer requests more than current
          stock on hand, the storefront should make the fallback lead time visible before checkout.
        </p>
      </section>
    </LegalPage>
  )
}
