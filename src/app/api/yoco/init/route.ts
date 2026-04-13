import { NextResponse } from 'next/server'

import {
  createYocoCheckout,
  getOrderForYoco,
  isYocoConfigured,
} from '@/lib/yoco'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const orderId = url.searchParams.get('order')

  if (!orderId) {
    return NextResponse.redirect(new URL('/checkout', request.url))
  }

  if (!isYocoConfigured()) {
    return NextResponse.redirect(
      new URL(`/checkout/success?order=${encodeURIComponent(orderId)}&payment=setup`, request.url)
    )
  }

  try {
    const order = await getOrderForYoco(orderId)

    if (order.status !== 'pending_payment') {
      return NextResponse.redirect(
        new URL(`/checkout/success?order=${encodeURIComponent(order.orderNumber)}`, request.url)
      )
    }

    // Create checkout with Yoco API
    const checkout = await createYocoCheckout(order)
    console.log('Checkout object keys:', Object.keys(checkout))

    // Yoco might return different field names, check what we got
    const redirectUrl = checkout.redirectUrl || checkout.url || checkout.checkoutUrl || checkout.link

    if (redirectUrl) {
      console.log('Redirecting to:', redirectUrl)
      return NextResponse.redirect(redirectUrl)
    }

    // If no redirect URL, return the full checkout object for debugging
    console.error('No redirect URL found in Yoco response:', checkout)
    return NextResponse.json(
      {
        error: 'No redirect URL from Yoco',
        checkoutData: checkout
      },
      { status: 400 }
    )
  } catch (error) {
    console.error('Yoco checkout error:', error)
    return NextResponse.redirect(new URL('/checkout?error=payment', request.url))
  }
}
