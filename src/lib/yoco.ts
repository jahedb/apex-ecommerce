import { createServiceRoleSupabaseClient } from '@/lib/supabase'

type YocoCheckoutOrder = {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  totalCents: number
  status: string
}

function getEnv(name: string) {
  return process.env[name]?.trim() ?? ''
}

export function isYocoConfigured() {
  return Boolean(getEnv('YOCO_SECRET_KEY'))
}

export function getYocoSecretKey() {
  return getEnv('YOCO_SECRET_KEY')
}

export function getYocoApiUrl() {
  return 'https://payments.yoco.com/api'
}

export function getAppUrl() {
  return (
    getEnv('APP_URL') ||
    getEnv('NEXT_PUBLIC_APP_URL') ||
    'http://127.0.0.1:3000'
  )
}

export async function createYocoCheckout(order: YocoCheckoutOrder) {
  const secretKey = getYocoSecretKey()
  const appUrl = getAppUrl()

  const response = await fetch(`${getYocoApiUrl()}/checkouts`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: order.totalCents,
      currency: 'ZAR',
      reference: order.id,
      successUrl: `${appUrl}/checkout/complete?checkoutId=:checkoutId`,
      cancelUrl: `${appUrl}/payfast/cancel?order=${encodeURIComponent(order.orderNumber)}`,
      failureUrl: `${appUrl}/payfast/cancel?order=${encodeURIComponent(order.orderNumber)}`,
      webhookUrl: `${appUrl}/api/yoco/webhook`,
      metadata: {
        orderId: order.id,
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
      },
    }),
    cache: 'no-store',
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('Yoco API error response:', error)
    throw new Error(`Yoco API error: ${error}`)
  }

  const data = await response.json()
  console.log('Yoco API response:', JSON.stringify(data, null, 2))

  return data
}

export async function getOrderForYoco(orderId: string) {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for Yoco init.')
  }

  const { data, error } = await supabase
    .from('orders')
    .select('id, order_number, customer_name, customer_email, customer_phone, total_cents, status')
    .eq('id', orderId)
    .single()

  if (error || !data) {
    throw new Error('Order not found.')
  }

  return {
    id: String(data.id),
    orderNumber: String(data.order_number),
    customerName: String(data.customer_name),
    customerEmail: String(data.customer_email),
    customerPhone: String(data.customer_phone),
    totalCents: Number(data.total_cents),
    status: String(data.status),
  } satisfies YocoCheckoutOrder
}

export async function markOrderPaymentStatus(input: {
  orderId: string
  paymentStatus: 'paid' | 'cancelled' | 'failed'
  paymentReference?: string
  provider?: string
}) {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for Yoco updates.')
  }

  const nextStatus =
    input.paymentStatus === 'paid'
      ? 'paid'
      : input.paymentStatus === 'cancelled'
        ? 'cancelled'
        : 'pending_payment'

  const { error } = await supabase
    .from('orders')
    .update({
      status: nextStatus,
      payment_provider: input.provider ?? 'yoco',
      payment_reference: input.paymentReference ?? null,
    })
    .eq('id', input.orderId)

  if (error) {
    throw new Error(error.message)
  }
}

