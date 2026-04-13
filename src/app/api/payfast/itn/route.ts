import { NextResponse } from 'next/server'

import { markOrderPaymentStatus, validatePayfastItn } from '@/lib/payfast'

export async function POST(request: Request) {
  const formData = await request.formData()
  const payload = Object.fromEntries(
    Array.from(formData.entries()).map(([key, value]) => [key, String(value)])
  ) as Record<string, string>

  const orderId = payload.m_payment_id

  if (!orderId) {
    return new NextResponse('Missing order reference', { status: 400 })
  }

  const valid = await validatePayfastItn(payload)

  if (!valid) {
    return new NextResponse('Invalid ITN', { status: 400 })
  }

  const paymentStatus = payload.payment_status?.toUpperCase()

  if (paymentStatus === 'COMPLETE') {
    await markOrderPaymentStatus({
      orderId,
      paymentStatus: 'paid',
      paymentReference: payload.pf_payment_id ?? payload.m_payment_id,
      provider: 'payfast',
    })
  } else if (paymentStatus === 'CANCELLED') {
    await markOrderPaymentStatus({
      orderId,
      paymentStatus: 'cancelled',
      paymentReference: payload.pf_payment_id ?? payload.m_payment_id,
      provider: 'payfast',
    })
  } else {
    await markOrderPaymentStatus({
      orderId,
      paymentStatus: 'failed',
      paymentReference: payload.pf_payment_id ?? payload.m_payment_id,
      provider: 'payfast',
    })
  }

  return new NextResponse('OK', { status: 200 })
}
