import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Payment Cancelled',
  description: 'Customer cancellation page after leaving the PayFast payment flow.',
}

export default async function PayfastCancelPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>
}) {
  const params = await searchParams
  const orderNumber = params.order ?? 'Pending'

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <div className="rounded-[2rem] border border-stone-300 bg-white p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">
          Payment cancelled
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-stone-950">Order {orderNumber}</h1>
        <p className="mt-4 text-base leading-7 text-stone-600">
          No payment was confirmed. The order remains in the system and can be retried from the
          admin side once you decide how you want to handle re-payment links.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white" href="/">
            Back to store
          </Link>
          <Link className="rounded-2xl border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900" href="/checkout">
            Start again
          </Link>
        </div>
      </div>
    </main>
  )
}
