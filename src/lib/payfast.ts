import { createHash } from 'node:crypto'

import { createServiceRoleSupabaseClient } from '@/lib/supabase'

type PayfastInitOrder = {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  totalCents: number
  status: string
}

function getEnv(name: string) {
  return process.env[name]?.trim() ?? ''
}

function encodeValue(value: string) {
  return encodeURIComponent(value).replace(/%20/g, '+')
}

export function isPayfastConfigured() {
  return Boolean(getEnv('PAYFAST_MERCHANT_ID') && getEnv('PAYFAST_MERCHANT_KEY'))
}

export function getPayfastProcessUrl() {
  return getEnv('PAYFAST_SANDBOX') === 'true'
    ? 'https://sandbox.payfast.co.za/eng/process'
    : 'https://www.payfast.co.za/eng/process'
}

export function getPayfastValidateUrl() {
  return getEnv('PAYFAST_SANDBOX') === 'true'
    ? 'https://sandbox.payfast.co.za/eng/query/validate'
    : 'https://www.payfast.co.za/eng/query/validate'
}

export function getAppUrl() {
  return (
    getEnv('APP_URL') ||
    getEnv('NEXT_PUBLIC_APP_URL') ||
    'http://127.0.0.1:3000'
  )
}

function buildSignaturePayload(fields: Record<string, string>) {
  const passphrase = getEnv('PAYFAST_PASSPHRASE')
  const entries = Object.entries(fields)
    .filter(([, value]) => value !== '')
    .sort(([left], [right]) => left.localeCompare(right))

  const serialized = entries
    .map(([key, value]) => `${key}=${encodeValue(value)}`)
    .join('&')

  return passphrase
    ? `${serialized}&passphrase=${encodeValue(passphrase)}`
    : serialized
}

export function generatePayfastSignature(fields: Record<string, string>) {
  return createHash('md5').update(buildSignaturePayload(fields)).digest('hex')
}

export function buildPayfastFormFields(order: PayfastInitOrder) {
  const appUrl = getAppUrl()
  const nameParts = order.customerName.trim().split(/\s+/)
  const firstName = nameParts.shift() ?? order.customerName
  const lastName = nameParts.join(' ')

  const fields: Record<string, string> = {
    merchant_id: getEnv('PAYFAST_MERCHANT_ID'),
    merchant_key: getEnv('PAYFAST_MERCHANT_KEY'),
    return_url: `${appUrl}/payfast/return?order=${encodeURIComponent(order.orderNumber)}`,
    cancel_url: `${appUrl}/payfast/cancel?order=${encodeURIComponent(order.orderNumber)}`,
    notify_url: `${appUrl}/api/payfast/itn`,
    name_first: firstName,
    name_last: lastName,
    email_address: order.customerEmail,
    m_payment_id: order.id,
    amount: (order.totalCents / 100).toFixed(2),
    item_name: `Apex order ${order.orderNumber}`,
    custom_str1: order.orderNumber,
  }

  return {
    ...fields,
    signature: generatePayfastSignature(fields),
  }
}

export async function getOrderForPayfast(orderId: string) {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for PayFast init.')
  }

  const { data, error } = await supabase
    .from('orders')
    .select('id, order_number, customer_name, customer_email, total_cents, status')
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
    totalCents: Number(data.total_cents),
    status: String(data.status),
  } satisfies PayfastInitOrder
}

export async function validatePayfastItn(formFields: Record<string, string>) {
  const { signature: receivedSignature = '', ...fields } = formFields
  const generatedSignature = generatePayfastSignature(fields)

  if (receivedSignature !== generatedSignature) {
    return false
  }

  const response = await fetch(getPayfastValidateUrl(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      ...fields,
      signature: receivedSignature,
    }).toString(),
    cache: 'no-store',
  })

  if (!response.ok) {
    return false
  }

  const text = (await response.text()).trim().toUpperCase()
  return text === 'VALID'
}

export async function markOrderPaymentStatus(input: {
  orderId: string
  paymentStatus: 'paid' | 'cancelled' | 'failed'
  paymentReference?: string
  provider?: string
}) {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for PayFast updates.')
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
      payment_provider: input.provider ?? 'payfast',
      payment_reference: input.paymentReference ?? null,
    })
    .eq('id', input.orderId)

  if (error) {
    throw new Error(error.message)
  }
}
