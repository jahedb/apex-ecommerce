'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'

function CheckoutCompleteContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const checkoutId = searchParams.get('checkoutId')
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing')
  const [orderId, setOrderId] = useState<string>('')

  useEffect(() => {
    async function handleCompletion() {
      if (!checkoutId) {
        setStatus('error')
        return
      }

      // Get the order ID from sessionStorage (set during checkout)
      const saved = typeof window !== 'undefined' ? sessionStorage.getItem('lastOrderId') : null

      if (saved) {
        setOrderId(saved)
        setStatus('success')

        try {
          // Fetch order details to get the order number
          const response = await fetch(`/api/orders/status?id=${encodeURIComponent(saved)}`)
          const orderData = await response.json()

          // Redirect to success page after 2 seconds
          // The webhook handles the order status update on the server
          setTimeout(() => {
            router.push(
              `/checkout/success?order=${encodeURIComponent(orderData.orderNumber || saved)}&orderId=${encodeURIComponent(saved)}`
            )
          }, 2000)
        } catch (error) {
          console.error('Failed to fetch order details:', error)
          // Redirect anyway with just the ID
          setTimeout(() => {
            router.push(`/checkout/success?orderId=${encodeURIComponent(saved)}`)
          }, 2000)
        }
      } else {
        // No order ID found - show success anyway since webhook will handle the update
        setStatus('success')
      }
    }

    handleCompletion()
  }, [checkoutId, router])

  if (status === 'processing') {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4">
        <div className="rounded-[2rem] border border-stone-300 bg-white p-8 text-center">
          <div className="inline-flex items-center gap-3">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-stone-300 border-t-stone-950"></div>
            <p className="text-sm font-medium text-stone-600">Confirming payment...</p>
          </div>
        </div>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4">
        <div className="rounded-[2rem] border border-stone-300 bg-white p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-600">Error</p>
          <h1 className="mt-3 text-2xl font-semibold text-stone-950">Payment confirmation failed</h1>
          <p className="mt-4 text-sm text-stone-600">
            Your payment was successful, but we couldn't confirm it. Please check your email or contact support.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white"
              href="/admin/orders"
            >
              View Orders
            </Link>
            <Link
              className="rounded-2xl border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900"
              href="/"
            >
              Back to Storefront
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4">
      <div className="rounded-[2rem] border border-stone-300 bg-white p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Success</p>
        <h1 className="mt-3 text-4xl font-semibold text-stone-950">Payment Confirmed!</h1>
        <p className="mt-4 text-base leading-7 text-stone-600">
          Thank you for your purchase. Your order has been confirmed and is being processed.
        </p>
        <p className="mt-3 text-sm text-stone-500">
          Redirecting you to order confirmation...
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white"
            href="/"
          >
            Back to storefront
          </Link>
          <Link
            className="rounded-2xl border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900"
            href="/admin/orders"
          >
            View Orders
          </Link>
        </div>
      </div>
    </main>
  )
}

export default function CheckoutCompletePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4">
          <div className="rounded-[2rem] border border-stone-300 bg-white p-8 text-center">
            <div className="inline-flex items-center gap-3">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-stone-300 border-t-stone-950"></div>
              <p className="text-sm font-medium text-stone-600">Loading...</p>
            </div>
          </div>
        </main>
      }
    >
      <CheckoutCompleteContent />
    </Suspense>
  )
}
