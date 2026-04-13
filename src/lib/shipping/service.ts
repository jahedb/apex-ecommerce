import { shippingQuoteRequestSchema } from '@/lib/admin-schemas'
import { courierGuyShippingProvider } from '@/lib/shipping/providers/courier-guy'
import { manualShippingProvider } from '@/lib/shipping/providers/manual'
import type { ShippingOption, ShippingQuoteRequest } from '@/lib/shipping/types'

function getCollectionOption(): ShippingOption {
  return {
    code: 'collection',
    name: 'Collect from workshop',
    provider: 'collection',
    serviceLevel: 'Collection',
    description: 'Pick up directly from the workshop once the order is ready.',
    priceCents: 0,
    estimatedDays: 'Ready according to product lead time',
    available: true,
  }
}

export async function quoteShippingOptions(input: ShippingQuoteRequest) {
  const parsed = shippingQuoteRequestSchema.parse(input)

  if (parsed.fulfillmentType === 'collection') {
    return [getCollectionOption()]
  }

  const providerResults = await Promise.all([
    courierGuyShippingProvider.quote(parsed),
    manualShippingProvider.quote(parsed),
  ])

  const options = providerResults.flat().filter((option) => option.available)

  return options.sort((left, right) => left.priceCents - right.priceCents)
}
