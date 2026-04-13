import { NextResponse } from 'next/server'

import {
  buildPayfastFormFields,
  getOrderForPayfast,
  getPayfastProcessUrl,
  isPayfastConfigured,
} from '@/lib/payfast'

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const orderId = url.searchParams.get('order')

  if (!orderId) {
    return NextResponse.redirect(new URL('/checkout', request.url))
  }

  if (!isPayfastConfigured()) {
    return NextResponse.redirect(
      new URL(`/checkout/success?order=${encodeURIComponent(orderId)}&payment=setup`, request.url)
    )
  }

  try {
    const order = await getOrderForPayfast(orderId)

    if (order.status !== 'pending_payment') {
      return NextResponse.redirect(
        new URL(`/checkout/success?order=${encodeURIComponent(order.orderNumber)}`, request.url)
      )
    }

    const fields = buildPayfastFormFields(order)
    const inputs = Object.entries(fields)
      .map(
        ([key, value]) =>
          `<input type="hidden" name="${escapeHtml(key)}" value="${escapeHtml(value)}" />`
      )
      .join('\n')

    const html = `<!doctype html>
<html lang="en">
  <body>
    <form id="payfast-form" action="${escapeHtml(getPayfastProcessUrl())}" method="post">
      ${inputs}
      <noscript><button type="submit">Continue to PayFast</button></noscript>
    </form>
    <script>document.getElementById('payfast-form').submit()</script>
  </body>
</html>`

    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    })
  } catch {
    return NextResponse.redirect(new URL('/checkout', request.url))
  }
}
