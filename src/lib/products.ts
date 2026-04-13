import { cache } from 'react'
import { z } from 'zod'

import { createServiceRoleSupabaseClient, createSupabaseClient } from '@/lib/supabase'

const productVariantSchema = z.object({
  id: z.string().min(1),
  sku: z.string().optional(),
  label: z.string().min(1),
  length: z.string().optional(),
  finish: z.string().optional(),
  priceCents: z.number().int().nonnegative(),
  weightKg: z.number().nonnegative().optional(),
  stockOnHand: z.number().int().nonnegative(),
  outOfStockLeadTime: z.string().min(1),
  stockUpdatedAt: z.string().optional(),
  inStock: z.boolean(),
})

export const productSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  category: z.string().min(1),
  shortDescription: z.string().min(1),
  description: z.string().optional(),
  priceFromCents: z.number().int().nonnegative(),
  leadTime: z.string().min(1),
  imageUrl: z.string().url().optional(),
  isActive: z.boolean(),
  sortOrder: z.number().int(),
  variants: z.array(productVariantSchema).min(1),
})

export type Product = z.infer<typeof productSchema>
export type ProductVariant = z.infer<typeof productVariantSchema>

type RecordValue = Record<string, unknown>

const fallbackProducts: Product[] = [
  {
    id: 'c-channel-41',
    slug: 'heavy-duty-c-channel',
    name: 'Heavy-Duty C-Channel',
    category: 'Framing',
    shortDescription: 'Pre-punched steel channel for shelving, supports, and workshop builds.',
    description:
      'A workshop-ready strut channel for shelving, support rails, bench structures, and industrial framing.',
    priceFromCents: 18900,
    leadTime: 'Ready in 2 to 4 working days',
    imageUrl:
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    isActive: true,
    sortOrder: 1,
    variants: [
      {
        id: 'c-channel-41-2m-galv',
        sku: 'CC-2M-GALV',
        label: '2.0m / Galvanised',
        length: '2.0m',
        finish: 'Galvanised',
        priceCents: 18900,
        weightKg: 4.2,
        stockOnHand: 18,
        outOfStockLeadTime: 'Ready in 5 to 7 working days',
        stockUpdatedAt: '2026-04-13T08:00:00.000Z',
        inStock: true,
      },
      {
        id: 'c-channel-41-3m-black',
        sku: 'CC-3M-BLK',
        label: '3.0m / Black Primer',
        length: '3.0m',
        finish: 'Black Primer',
        priceCents: 24900,
        weightKg: 6.1,
        stockOnHand: 4,
        outOfStockLeadTime: 'Ready in 5 to 7 working days',
        stockUpdatedAt: '2026-04-13T08:00:00.000Z',
        inStock: true,
      },
    ],
  },
  {
    id: 'corner-bracket-90',
    slug: 'reinforced-corner-bracket',
    name: 'Reinforced Corner Bracket',
    category: 'Brackets',
    shortDescription: 'Strong right-angle bracket for counters, benches, and heavy timber work.',
    description:
      'Thick-gauge steel bracket for heavy counters, reinforced corners, racking support, and timber framing jobs.',
    priceFromCents: 4500,
    leadTime: 'Ready in 1 to 3 working days',
    imageUrl:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    isActive: true,
    sortOrder: 2,
    variants: [
      {
        id: 'corner-bracket-90-zinc',
        sku: 'BR-90-ZN',
        label: '90 x 90mm / Zinc',
        finish: 'Zinc',
        priceCents: 4500,
        weightKg: 0.4,
        stockOnHand: 32,
        outOfStockLeadTime: 'Ready in 3 to 5 working days',
        stockUpdatedAt: '2026-04-13T08:00:00.000Z',
        inStock: true,
      },
      {
        id: 'corner-bracket-90-powder',
        sku: 'BR-90-PC',
        label: '90 x 90mm / Powder Coat',
        finish: 'Powder Coat',
        priceCents: 5200,
        weightKg: 0.4,
        stockOnHand: 14,
        outOfStockLeadTime: 'Ready in 3 to 5 working days',
        stockUpdatedAt: '2026-04-13T08:00:00.000Z',
        inStock: true,
      },
    ],
  },
  {
    id: 'shelf-bracket-450',
    slug: 'industrial-shelf-bracket',
    name: 'Industrial Shelf Bracket',
    category: 'Shelving',
    shortDescription: 'Clean, load-ready shelf bracket for storerooms, shops, and garages.',
    description:
      'Steel shelf bracket designed for practical daily use in storerooms, warehouses, home workshops, and retail fit-outs.',
    priceFromCents: 7200,
    leadTime: 'Ready in 2 to 5 working days',
    imageUrl:
      'https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1200&q=80',
    isActive: true,
    sortOrder: 3,
    variants: [
      {
        id: 'shelf-bracket-450-white',
        sku: 'SB-450-WHT',
        label: '450mm / White',
        finish: 'White',
        priceCents: 7200,
        weightKg: 0.9,
        stockOnHand: 9,
        outOfStockLeadTime: 'Ready in 4 to 6 working days',
        stockUpdatedAt: '2026-04-13T08:00:00.000Z',
        inStock: true,
      },
      {
        id: 'shelf-bracket-600-black',
        sku: 'SB-600-BLK',
        label: '600mm / Matte Black',
        finish: 'Matte Black',
        priceCents: 8900,
        weightKg: 1.1,
        stockOnHand: 3,
        outOfStockLeadTime: 'Ready in 4 to 6 working days',
        stockUpdatedAt: '2026-04-13T08:00:00.000Z',
        inStock: true,
      },
    ],
  },
]

function asString(value: unknown, fallback = '') {
  return typeof value === 'string' ? value : fallback
}

function asNumber(value: unknown, fallback = 0) {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function asBoolean(value: unknown, fallback = false) {
  return typeof value === 'boolean' ? value : fallback
}

function normalizeVariant(input: unknown, index: number): ProductVariant {
  const row = typeof input === 'object' && input !== null ? (input as RecordValue) : {}
  const length = asString(row.length)
  const finish = asString(row.finish)
  const label =
    asString(row.label) ||
    asString(row.option_label) ||
    [length, finish].filter(Boolean).join(' / ') ||
    `Option ${index + 1}`

  return productVariantSchema.parse({
    id: asString(row.id) || `variant-${index + 1}`,
    sku: asString(row.sku) || undefined,
    label,
    length: length || undefined,
    finish: finish || undefined,
    priceCents: asNumber(row.price_cents) || asNumber(row.priceCents),
    weightKg: asNumber(row.weight_kg) || asNumber(row.weightKg) || undefined,
    stockOnHand: asNumber(row.stock_on_hand),
    outOfStockLeadTime:
      asString(row.out_of_stock_lead_time) || 'Ready in 5 to 7 working days',
    stockUpdatedAt: asString(row.stock_updated_at) || undefined,
    inStock:
      asBoolean(row.in_stock, true) &&
      asBoolean(row.is_active, true) &&
      asNumber(row.stock_on_hand, 0) > 0,
  })
}

function normalizeProduct(input: unknown): Product {
  const row = typeof input === 'object' && input !== null ? (input as RecordValue) : {}
  const rawVariants = Array.isArray(row.product_variants)
    ? row.product_variants
    : Array.isArray(row.variants)
      ? row.variants
      : []

  const variants = rawVariants.map((variant, index) => normalizeVariant(variant, index))

  const normalizedVariants = variants.length
    ? variants
    : [
        {
          id: `${asString(row.id)}-default`,
          label: 'Standard',
          priceCents: asNumber(row.price_from_cents),
          stockOnHand: 0,
          outOfStockLeadTime: asString(row.lead_time) || 'Ready in 5 to 7 working days',
          inStock: true,
        },
      ]

  const prices = normalizedVariants.map((variant) => variant.priceCents)
  const anyInStock = normalizedVariants.some((variant) => variant.inStock && variant.stockOnHand > 0)

  return productSchema.parse({
    id: asString(row.id),
    slug: asString(row.slug) || asString(row.id),
    name: asString(row.name),
    category: asString(row.category) || 'Steel Products',
    shortDescription:
      asString(row.short_description) ||
      asString(row.shortDescription) ||
      'Built for site, shop, and storage use.',
    description: asString(row.description) || undefined,
    priceFromCents:
      asNumber(row.price_from_cents) || asNumber(row.priceFromCents) || Math.min(...prices),
    leadTime:
      anyInStock
        ? asString(row.lead_time) || asString(row.leadTime) || 'Ready in 2 to 5 working days'
        : normalizedVariants[0]?.outOfStockLeadTime || 'Ready in 5 to 7 working days',
    imageUrl: asString(row.image_url) || asString(row.imageUrl) || undefined,
    isActive: asBoolean(row.is_active, true),
    sortOrder: asNumber(row.sort_order),
    variants: normalizedVariants,
  })
}

const productSelect = `
  id,
  slug,
  name,
  category,
  short_description,
  description,
  lead_time,
  image_url,
  is_active,
  sort_order,
  product_variants (
    id,
    sku,
    option_label,
    length,
    finish,
    price_cents,
    weight_kg,
    stock_on_hand,
    out_of_stock_lead_time,
    stock_updated_at,
    in_stock,
    is_active
  )
`

export const getProducts = cache(async () => {
  const supabase = createSupabaseClient()

  if (!supabase) {
    return fallbackProducts
  }

  const { data, error } = await supabase
    .from('products')
    .select(productSelect)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true })

  if (error || !data) {
    return fallbackProducts
  }

  const normalized = data
    .map((row) => {
      try {
        return normalizeProduct(row)
      } catch {
        return null
      }
    })
    .filter((product): product is Product => product !== null)

  return normalized.length ? normalized : fallbackProducts
})

export async function getAdminProducts() {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    return fallbackProducts
  }

  const { data, error } = await supabase
    .from('products')
    .select(productSelect)
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true })

  if (error || !data) {
    return fallbackProducts
  }

  return data
    .map((row) => {
      try {
        return normalizeProduct(row)
      } catch {
        return null
      }
    })
    .filter((product): product is Product => product !== null)
}

export async function getAdminProductById(id: string) {
  const products = await getAdminProducts()
  return products.find((product) => product.id === id) ?? null
}

export type StockDashboardItem = {
  productId: string
  productName: string
  productSlug: string
  category: string
  variantId: string
  variantLabel: string
  sku?: string
  stockOnHand: number
  inStock: boolean
  outOfStockLeadTime: string
  stockUpdatedAt?: string
}

function daysSince(isoDate?: string) {
  if (!isoDate) {
    return Number.POSITIVE_INFINITY
  }

  const now = Date.now()
  const then = new Date(isoDate).getTime()

  if (!Number.isFinite(then)) {
    return Number.POSITIVE_INFINITY
  }

  return Math.floor((now - then) / (1000 * 60 * 60 * 24))
}

export async function getStockDashboard() {
  const products = await getAdminProducts()

  const variants: StockDashboardItem[] = products.flatMap((product) =>
    product.variants.map((variant) => ({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      category: product.category,
      variantId: variant.id,
      variantLabel: variant.label,
      sku: variant.sku,
      stockOnHand: variant.stockOnHand,
      inStock: variant.inStock,
      outOfStockLeadTime: variant.outOfStockLeadTime,
      stockUpdatedAt: variant.stockUpdatedAt,
    }))
  )

  const lowStock = variants
    .filter((variant) => variant.stockOnHand > 0 && variant.stockOnHand <= 5)
    .sort((left, right) => left.stockOnHand - right.stockOnHand)
  const outOfStock = variants.filter((variant) => variant.stockOnHand === 0 || !variant.inStock)
  const stale = variants
    .filter((variant) => daysSince(variant.stockUpdatedAt) >= 7)
    .sort((left, right) => daysSince(right.stockUpdatedAt) - daysSince(left.stockUpdatedAt))

  return {
    variants,
    lowStock,
    outOfStock,
    stale,
    totalVariants: variants.length,
  }
}
