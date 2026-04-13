import { quoteRequestSchema, type QuoteRequestInput } from '@/lib/quote-schemas'
import { createServiceRoleSupabaseClient } from '@/lib/supabase'

type RecordValue = Record<string, unknown>

function asString(value: unknown, fallback = '') {
  return typeof value === 'string' ? value : fallback
}

export type AdminQuoteRequest = {
  id: string
  createdAt: string
  fullName: string
  email: string
  phone: string
  companyName: string
  projectName: string
  projectLocation: string
  preferredContact: string
  requestDetails: string
  status: string
}

function normalizeQuote(row: RecordValue): AdminQuoteRequest {
  return {
    id: asString(row.id),
    createdAt: asString(row.created_at),
    fullName: asString(row.full_name),
    email: asString(row.email),
    phone: asString(row.phone),
    companyName: asString(row.company_name),
    projectName: asString(row.project_name),
    projectLocation: asString(row.project_location),
    preferredContact: asString(row.preferred_contact),
    requestDetails: asString(row.request_details),
    status: asString(row.status) || 'new',
  }
}

export async function createQuoteRequest(input: QuoteRequestInput) {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required to save quote requests.')
  }

  const payload = quoteRequestSchema.parse(input)

  const { data, error } = await supabase
    .from('quote_requests')
    .insert({
      full_name: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      company_name: payload.companyName || null,
      project_name: payload.projectName || null,
      project_location: payload.projectLocation || null,
      preferred_contact: payload.preferredContact,
      request_details: payload.requestDetails,
      status: 'new',
    })
    .select('id')
    .single()

  if (error || !data) {
    throw new Error(error?.message ?? 'Could not save quote request.')
  }

  return { id: String(data.id) }
}

export async function getAdminQuoteRequests() {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    return []
  }

  const { data, error } = await supabase
    .from('quote_requests')
    .select(
      'id, created_at, full_name, email, phone, company_name, project_name, project_location, preferred_contact, request_details, status'
    )
    .order('created_at', { ascending: false })

  if (error || !data) {
    return []
  }

  return data.map((row) => normalizeQuote(row as RecordValue))
}
