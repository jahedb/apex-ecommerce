import { z } from 'zod'

export const quoteRequestSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.email(),
  phone: z.string().trim().min(7).max(32),
  companyName: z.string().trim().max(120).optional(),
  projectName: z.string().trim().max(160).optional(),
  projectLocation: z.string().trim().max(160).optional(),
  preferredContact: z.enum(['email', 'phone', 'either']),
  requestDetails: z.string().trim().min(15).max(2000),
})

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>
