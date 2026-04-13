import { NextResponse } from 'next/server'

import { shippingQuoteRequestSchema } from '@/lib/admin-schemas'
import { quoteShippingOptions } from '@/lib/shipping/service'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const payload = shippingQuoteRequestSchema.parse(body)
    const options = await quoteShippingOptions(payload)

    return NextResponse.json({ options })
  } catch {
    return NextResponse.json(
      { error: 'We could not load shipping options for that request.' },
      { status: 400 }
    )
  }
}
