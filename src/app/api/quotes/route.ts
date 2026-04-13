import { NextResponse } from 'next/server'

import { createQuoteRequest } from '@/lib/quotes'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const result = await createQuoteRequest(body)

    return NextResponse.json({ quoteRequest: result })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'We could not save your quote request.'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
