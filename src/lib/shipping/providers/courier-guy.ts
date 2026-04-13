import type { ShippingOption, ShippingProvider } from '@/lib/shipping/types'

const courierGuyEndpoint = process.env.COURIER_GUY_API_URL
const courierGuyApiKey = process.env.COURIER_GUY_API_KEY

export const courierGuyShippingProvider: ShippingProvider = {
  async quote(input) {
    if (input.fulfillmentType !== 'delivery' || !courierGuyEndpoint || !courierGuyApiKey) {
      return []
    }

    const response = await fetch(courierGuyEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${courierGuyApiKey}`,
      },
      body: JSON.stringify({
        city: input.city,
        suburb: input.suburb,
        postalCode: input.postalCode,
        items: input.items,
      }),
      cache: 'no-store',
    })

    if (!response.ok) {
      return []
    }

    const payload = (await response.json()) as {
      options?: Array<{
        code?: string
        name?: string
        serviceLevel?: string
        description?: string
        priceCents?: number
        estimatedDays?: string
      }>
    }

    return (payload.options ?? []).map<ShippingOption>((option, index) => ({
      code: option.code ?? `courier-guy-${index + 1}`,
      name: option.name ?? 'Courier Guy delivery',
      provider: 'courier-guy',
      serviceLevel: option.serviceLevel ?? 'Standard',
      description: option.description ?? 'Live quote returned by The Courier Guy.',
      priceCents: option.priceCents ?? 0,
      estimatedDays: option.estimatedDays ?? 'Quoted at checkout',
      available: true,
    }))
  },
}
