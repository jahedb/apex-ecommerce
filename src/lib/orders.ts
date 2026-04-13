import { checkoutOrderSchema } from '@/lib/admin-schemas'
import { quoteShippingOptions } from '@/lib/shipping/service'
import { createServiceRoleSupabaseClient } from '@/lib/supabase'

export type AdminOrderListItem = {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  status: string
  fulfillmentType: string
  shippingMethodName: string | null
  totalCents: number
  createdAt: string
}

type RecordValue = Record<string, unknown>

function asString(value: unknown, fallback = '') {
  return typeof value === 'string' ? value : fallback
}

function asNumber(value: unknown, fallback = 0) {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function normalizeOrder(row: RecordValue): AdminOrderListItem {
  return {
    id: asString(row.id),
    orderNumber: asString(row.order_number) || 'Draft',
    customerName: asString(row.customer_name) || 'Unknown customer',
    customerEmail: asString(row.customer_email),
    status: asString(row.status) || 'draft',
    fulfillmentType: asString(row.fulfillment_type) || 'collection',
    shippingMethodName: asString(row.shipping_method_name) || null,
    totalCents: asNumber(row.total_cents),
    createdAt: asString(row.created_at),
  }
}

export async function getAdminOrders(input?: { status?: string; query?: string }) {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    return []
  }

  let query = supabase.from('orders').select(
      'id, order_number, customer_name, customer_email, status, fulfillment_type, shipping_method_name, total_cents, created_at'
    )

  if (input?.status && input.status !== 'all') {
    query = query.eq('status', input.status)
  }

  if (input?.query) {
    const search = input.query.trim()
    if (search) {
      query = query.or(`customer_email.ilike.%${search}%,order_number.ilike.%${search}%`)
    }
  }

  const { data, error } = await query.order('created_at', { ascending: false })

  if (error || !data) {
    return []
  }

  return data.map((row) => normalizeOrder(row as RecordValue))
}

export async function getAdminOrderById(id: string) {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    return null
  }

  const { data, error } = await supabase
    .from('orders')
    .select(
      `
        id,
        order_number,
        customer_name,
        customer_email,
        customer_phone,
        status,
        fulfillment_type,
        shipping_method_code,
        shipping_method_name,
        shipping_cents,
        subtotal_cents,
        total_cents,
        delivery_address,
        city,
        suburb,
        postal_code,
        notes,
        payment_provider,
        payment_reference,
        created_at,
        order_items (
          id,
          product_name,
          variant_label,
          quantity,
          unit_price_cents,
          line_total_cents
        )
      `
    )
    .eq('id', id)
    .single()

  if (error || !data) {
    return null
  }

  return data as RecordValue
}

export async function getOrderSummaryById(id: string) {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    return null
  }

  const { data, error } = await supabase
    .from('orders')
    .select(
      'id, order_number, status, customer_name, customer_email, total_cents, shipping_method_name, payment_provider, payment_reference'
    )
    .eq('id', id)
    .single()

  if (error || !data) {
    return null
  }

  return data as RecordValue
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
}

function generateOrderNumber() {
  const now = new Date()
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, '')
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase()

  return `APEX-${datePart}-${randomPart}`
}

export async function createOrder(input: unknown) {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required to create orders.')
  }

  const payload = checkoutOrderSchema.parse(input)
  const shippingOptions = await quoteShippingOptions({
    fulfillmentType: payload.fulfillmentType,
    city: payload.city,
    suburb: payload.suburb,
    postalCode: payload.postalCode,
    items: payload.items,
  })

  const selectedShipping =
    shippingOptions.find((option) => option.code === payload.shippingMethodCode) ?? shippingOptions[0]

  if (!selectedShipping) {
    throw new Error('No shipping option matched the current checkout details.')
  }

  const subtotalCents = payload.items.reduce(
    (total, item) => total + item.unitPriceCents * item.quantity,
    0
  )
  const shippingCents = selectedShipping.priceCents
  const totalCents = subtotalCents + shippingCents
  const orderNumber = generateOrderNumber()

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      order_number: orderNumber,
      status: 'pending_payment',
      customer_name: payload.customerName,
      customer_email: payload.customerEmail,
      customer_phone: payload.customerPhone,
      fulfillment_type: payload.fulfillmentType,
      shipping_method_code: selectedShipping.code,
      shipping_method_name: selectedShipping.name,
      shipping_cents: shippingCents,
      subtotal_cents: subtotalCents,
      total_cents: totalCents,
      delivery_address: payload.deliveryAddress || null,
      suburb: payload.suburb || null,
      city: payload.city || null,
      postal_code: payload.postalCode || null,
      notes: payload.notes || null,
    })
    .select('id, order_number, total_cents, shipping_method_name')
    .single()

  if (orderError || !order) {
    throw new Error(orderError?.message ?? 'Could not create order.')
  }

  const itemRows = payload.items.map((item) => ({
    order_id: order.id,
    product_id: isUuid(item.productId) ? item.productId : null,
    variant_id: isUuid(item.variantId) ? item.variantId : null,
    product_name: item.name,
    variant_label: item.variantLabel,
    sku: null,
    quantity: item.quantity,
    unit_price_cents: item.unitPriceCents,
    line_total_cents: item.unitPriceCents * item.quantity,
  }))

  const { error: itemError } = await supabase.from('order_items').insert(itemRows)

  if (itemError) {
    await supabase.from('orders').delete().eq('id', order.id)
    throw new Error(itemError.message)
  }

  await supabase.from('shipping_quotes').insert({
    provider: selectedShipping.provider,
    method_code: selectedShipping.code,
    method_name: selectedShipping.name,
    destination_city: payload.city || null,
    destination_suburb: payload.suburb || null,
    postal_code: payload.postalCode || null,
    quote_payload: {
      serviceLevel: selectedShipping.serviceLevel,
      description: selectedShipping.description,
      estimatedDays: selectedShipping.estimatedDays,
      items: payload.items,
    },
    amount_cents: selectedShipping.priceCents,
  })

  return {
    id: String(order.id),
    orderNumber: String(order.order_number),
    totalCents: Number(order.total_cents),
    shippingMethodName: String(order.shipping_method_name),
  }
}
