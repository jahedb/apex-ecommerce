import { NextResponse } from 'next/server'

import { markOrderPaymentStatus } from '@/lib/yoco'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Yoco webhook payload structure
    const { id, status, metadata } = body

    if (!id || !status) {
      console.error('Yoco webhook: Missing required fields', body)
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Extract order ID from metadata
    const orderId = metadata?.orderId

    if (!orderId) {
      console.error('Yoco webhook: No order ID in metadata', body)
      return NextResponse.json(
        { error: 'No order ID in webhook' },
        { status: 400 }
      )
    }

    console.log('Yoco webhook received:', { checkoutId: id, status, orderId })

    // Map Yoco status to our order status
    // Yoco states: pending, completed, failed, expired, cancelled
    let paymentStatus: 'paid' | 'cancelled' | 'failed' | null = null

    if (status === 'completed') {
      paymentStatus = 'paid'
    } else if (status === 'failed') {
      paymentStatus = 'failed'
    } else if (status === 'expired' || status === 'cancelled') {
      paymentStatus = 'cancelled'
    } else if (status === 'pending') {
      // Don't update order yet - payment is still being processed
      return NextResponse.json({ success: true })
    }

    if (!paymentStatus) {
      console.warn('Yoco webhook: Unknown status', status)
      return NextResponse.json({ success: true })
    }

    // Update order status in database
    await markOrderPaymentStatus({
      orderId,
      paymentStatus,
      paymentReference: id,
      provider: 'yoco',
    })

    console.log('Order updated:', { orderId, paymentStatus })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Yoco webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}
