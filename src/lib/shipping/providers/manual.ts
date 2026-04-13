import type { ShippingOption, ShippingProvider } from '@/lib/shipping/types'

function getSubtotalCents(items: Array<{ quantity: number; unitPriceCents: number }>) {
  return items.reduce((total, item) => total + item.quantity * item.unitPriceCents, 0)
}

export const manualShippingProvider: ShippingProvider = {
  async quote(input) {
    if (input.fulfillmentType !== 'delivery') {
      return []
    }

    const subtotalCents = getSubtotalCents(input.items)

    const options: ShippingOption[] = [
      {
        code: 'manual-economy',
        name: 'Economy courier',
        provider: 'manual',
        serviceLevel: 'Economy',
        description: 'Budget road freight for standard addresses.',
        priceCents: subtotalCents >= 250000 ? 0 : 9500,
        estimatedDays: '2 to 5 working days',
        available: true,
      },
      {
        code: 'manual-priority',
        name: 'Priority courier',
        provider: 'manual',
        serviceLevel: 'Priority',
        description: 'Faster delivery for urgent site jobs.',
        priceCents: 16500,
        estimatedDays: '1 to 3 working days',
        available: true,
      },
    ]

    return options
  },
}
