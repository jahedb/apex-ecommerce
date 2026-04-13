import type { Metadata } from 'next'
import Link from 'next/link'

import { isYocoConfigured } from '@/lib/yoco'

export const metadata: Metadata = {
  title: 'Order Received',
  description: 'Your order has been saved and is ready for payment confirmation.',
}

type OrderStatus = {
  id: string
  orderNumber: string
  status: 'pending_payment' | 'paid' | 'cancelled' | 'failed'
  paymentProvider?: string
  totalCents?: number
}

async function getOrderStatus(orderId: string): Promise<OrderStatus | null> {
  if (!orderId) return null

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/orders/status?id=${encodeURIComponent(orderId)}`,
      { cache: 'no-store' }
    )

    if (!response.ok) return null

    return await response.json()
  } catch (error) {
    console.error('Failed to fetch order status:', error)
    return null
  }
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; orderId?: string; payment?: string }>
}) {
  const params = await searchParams
  const orderNumber = params.order ?? 'Pending'
  const orderId = params.orderId ?? ''
  const yocoReady = isYocoConfigured()
  const paymentNeedsSetup = params.payment === 'setup'

  // Fetch the current order status
  const orderStatus = await getOrderStatus(orderId)
  const isPaid = orderStatus?.status === 'paid'

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <div className="rounded-[2rem] border border-stone-300 bg-white p-8 shadow-[0_30px_80px_-45px_rgba(41,37,36,0.45)]">
        {isPaid ? (
          <>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">
              Payment confirmed
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-stone-950">Order {orderStatus.orderNumber}</h1>
            <p className="mt-4 text-base leading-7 text-stone-600">
              Thank you for your payment! Your order has been confirmed and the team is now processing it.
            </p>
            <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
              A confirmation email has been sent to your email address with details and tracking information.
            </div>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">
              Order saved
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-stone-950">Order {orderStatus?.orderNumber || orderNumber}</h1>
            <p className="mt-4 text-base leading-7 text-stone-600">
              Your order is now in the admin backend and waiting for payment.
            </p>
            {yocoReady && orderId ? (
              <p className="mt-3 text-sm leading-6 text-stone-600">
                Continue to secure payment to complete your order.
              </p>
            ) : null}
            {paymentNeedsSetup || !yocoReady ? (
              <div className="mt-5 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                Yoco is not configured yet. Finish the payment setup before enabling live payment.
              </div>
            ) : null}
          </>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {!isPaid && yocoReady && orderId ? (
            <a
              className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white"
              href={`/api/yoco/init?order=${encodeURIComponent(orderId)}`}
            >
              Continue to payment
            </a>
          ) : isPaid ? (
            <Link
              className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white"
              href={orderId ? `/admin/orders?id=${encodeURIComponent(orderId)}` : '/'}
            >
              View order
            </Link>
          ) : (
            <Link className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white" href="/">
              Back to storefront
            </Link>
          )}
          {!isPaid && (
            <Link
              className="rounded-2xl border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900"
              href="/checkout"
            >
              Create another order
            </Link>
          )}
        </div>
      </div>
    </main>
  )
}
