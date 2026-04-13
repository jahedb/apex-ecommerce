export const company = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME || 'Apex Steel Works (Pty) Ltd',
  tradingName: process.env.NEXT_PUBLIC_TRADING_NAME || 'Apex Steel Works',
  legalStatus: process.env.NEXT_PUBLIC_LEGAL_STATUS || 'Private company',
  registrationNumber:
    process.env.NEXT_PUBLIC_COMPANY_REGISTRATION_NUMBER || '2026/000000/07',
  placeOfRegistration: process.env.NEXT_PUBLIC_PLACE_OF_REGISTRATION || 'South Africa',
  directors:
    process.env.NEXT_PUBLIC_COMPANY_DIRECTORS || 'Director details to be completed',
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'sales@example.com',
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || '+27 00 000 0000',
  website: process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || 'http://127.0.0.1:3000',
  physicalAddress:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ||
    'Physical trading address to be completed before launch',
  serviceAddress:
    process.env.NEXT_PUBLIC_SERVICE_ADDRESS ||
    'Legal service address to be completed before launch',
  returnsEmail: process.env.NEXT_PUBLIC_RETURNS_EMAIL || 'returns@example.com',
  informationOfficer:
    process.env.NEXT_PUBLIC_INFORMATION_OFFICER || 'Information Officer to be appointed',
  informationOfficerEmail:
    process.env.NEXT_PUBLIC_INFORMATION_OFFICER_EMAIL || 'privacy@example.com',
  supportHours:
    process.env.NEXT_PUBLIC_SUPPORT_HOURS || 'Monday to Friday, 08:00 to 17:00',
} as const

export function stripProtocol(url: string) {
  return url.replace(/^https?:\/\//, '')
}
