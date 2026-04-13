import { z } from 'zod'

import { shippingQuoteRequestSchema } from '@/lib/admin-schemas'

export type ShippingQuoteRequest = z.infer<typeof shippingQuoteRequestSchema>

export type ShippingOption = {
  code: string
  name: string
  provider: 'collection' | 'manual' | 'courier-guy'
  serviceLevel: string
  description: string
  priceCents: number
  estimatedDays: string
  available: boolean
}

export type ShippingProvider = {
  quote(input: ShippingQuoteRequest): Promise<ShippingOption[]>
}
