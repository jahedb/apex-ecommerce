import { createServiceRoleSupabaseClient } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const orderId = url.searchParams.get('id')

  if (!orderId) {
    return NextResponse.json({ error: 'Order ID required' }, { status: 400 })
  }

  try {
    const supabase = createServiceRoleSupabaseClient()

    if (!supabase) {
      return NextResponse.json({ error: 'Service error' }, { status: 500 })
    }

    const { data, error } = await supabase
      .from('orders')
      .select('id, order_number, status, payment_provider, total_cents, customer_name, customer_email')
      .eq('id', orderId)
      .single()

    if (error || !data) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    return NextResponse.json({
      id: data.id,
      orderNumber: data.order_number,
      status: data.status,
      paymentProvider: data.payment_provider,
      totalCents: data.total_cents,
      customerName: data.customer_name,
      customerEmail: data.customer_email,
    })
  } catch (error) {
    console.error('Order status error:', error)
    return NextResponse.json({ error: 'Failed to fetch order' }, { status: 500 })
  }
}
