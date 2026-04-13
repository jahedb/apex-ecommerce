import { z } from 'zod'

export const adminLoginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
})

export const productFormSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  category: z.string().min(2),
  shortDescription: z.string().min(10).max(180),
  description: z.string().min(20),
  leadTime: z.string().min(4),
  imageUrl: z.url().or(z.literal('')),
  sortOrder: z.coerce.number().int().min(0),
  isActive: z.boolean(),
})

export const variantFormSchema = z.object({
  sku: z.string().min(2),
  optionLabel: z.string().min(2),
  length: z.string().optional(),
  finish: z.string().optional(),
  priceCents: z.coerce.number().int().min(0),
  weightKg: z.coerce.number().min(0),
  stockOnHand: z.coerce.number().int().min(0),
  outOfStockLeadTime: z.string().trim().min(4).max(120),
  inStock: z.boolean(),
  isActive: z.boolean(),
})

export const shippingQuoteItemSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1),
  name: z.string().min(1),
  variantLabel: z.string().min(1),
  unitPriceCents: z.number().int().min(0),
  weightKg: z.number().min(0).optional(),
  quantity: z.number().int().positive(),
})

export const shippingQuoteRequestSchema = z.object({
  fulfillmentType: z.enum(['collection', 'delivery']),
  city: z.string().trim().max(120).optional(),
  suburb: z.string().trim().max(120).optional(),
  postalCode: z.string().trim().max(16).optional(),
  items: z.array(shippingQuoteItemSchema).min(1),
})

export const orderStatusSchema = z.enum([
  'draft',
  'pending_payment',
  'paid',
  'processing',
  'ready_for_collection',
  'shipped',
  'completed',
  'cancelled',
])

export const checkoutOrderSchema = z
  .object({
    customerName: z.string().trim().min(2).max(120),
    customerEmail: z.email(),
    customerPhone: z.string().trim().min(7).max(32),
    fulfillmentType: z.enum(['collection', 'delivery']),
    shippingMethodCode: z.string().min(1),
    deliveryAddress: z.string().trim().max(500).optional(),
    city: z.string().trim().max(120).optional(),
    suburb: z.string().trim().max(120).optional(),
    postalCode: z.string().trim().max(16).optional(),
    notes: z.string().trim().max(500).optional(),
    items: z.array(shippingQuoteItemSchema).min(1),
  })
  .superRefine((value, context) => {
    if (value.fulfillmentType === 'delivery') {
      if (!value.deliveryAddress) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Delivery address is required for courier orders.',
          path: ['deliveryAddress'],
        })
      }

      if (!value.city) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'City is required for courier orders.',
          path: ['city'],
        })
      }

      if (!value.postalCode) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Postal code is required for courier orders.',
          path: ['postalCode'],
        })
      }
    }
  })
