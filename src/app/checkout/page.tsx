import type { Metadata } from 'next'
import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'

import { CheckoutClient } from '@/components/checkout-client'

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Guest checkout for steel products with redirect-based payment and simple delivery capture.',
}

export default function CheckoutPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <Link className="text-sm font-medium text-stone-600 hover:text-stone-950" href="/">
          Back to products
        </Link>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-950">Checkout</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-stone-700">
          Keep the order process simple: confirm the cart, capture delivery details, and send the
          customer to a secure payment page.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-900 shadow-sm">
          <ShieldCheck className="h-4 w-4 text-amber-700" />
          Guest checkout with redirect payment
        </div>
      </div>

      <CheckoutClient />
    </main>
  )
}
