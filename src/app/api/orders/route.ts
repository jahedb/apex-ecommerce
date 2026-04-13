import { NextResponse } from 'next/server'

import { createOrder } from '@/lib/orders'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const order = await createOrder(body)

    return NextResponse.json({ order })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'We could not create the order right now.'

    return NextResponse.json({ error: message }, { status: 400 })
  }
}
