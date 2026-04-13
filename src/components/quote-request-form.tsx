'use client'

import { Building2, Mail, MapPinned, MessageSquareQuote, Phone, Send } from 'lucide-react'
import { useState } from 'react'

const preferredContactOptions = [
  { value: 'email', label: 'Email me' },
  { value: 'phone', label: 'Call me' },
  { value: 'either', label: 'Either is fine' },
] as const

export function QuoteRequestForm() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [projectName, setProjectName] = useState('')
  const [projectLocation, setProjectLocation] = useState('')
  const [preferredContact, setPreferredContact] = useState<'email' | 'phone' | 'either'>('email')
  const [requestDetails, setRequestDetails] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setPending(true)

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          companyName,
          projectName,
          projectLocation,
          preferredContact,
          requestDetails,
        }),
      })

      const payload = (await response.json()) as {
        error?: string
      }

      if (!response.ok) {
        setError(payload.error ?? 'We could not send your quote request.')
        return
      }

      setSuccess('Quote request sent. We will get back to you as soon as possible.')
      setFullName('')
      setEmail('')
      setPhone('')
      setCompanyName('')
      setProjectName('')
      setProjectLocation('')
      setPreferredContact('email')
      setRequestDetails('')
    } catch {
      setError('We could not send your quote request right now.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-stone-700">
            <Building2 className="h-4 w-4" />
            Full name
          </span>
          <input
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-stone-500"
            onChange={(event) => setFullName(event.target.value)}
            required
            value={fullName}
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-stone-700">
            <Mail className="h-4 w-4" />
            Email
          </span>
          <input
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-stone-500"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-stone-700">
            <Phone className="h-4 w-4" />
            Phone
          </span>
          <input
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-stone-500"
            onChange={(event) => setPhone(event.target.value)}
            required
            type="tel"
            value={phone}
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-stone-700">
            <Building2 className="h-4 w-4" />
            Company name
          </span>
          <input
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-stone-500"
            onChange={(event) => setCompanyName(event.target.value)}
            value={companyName}
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-stone-700">
            <MessageSquareQuote className="h-4 w-4" />
            Project name
          </span>
          <input
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-stone-500"
            onChange={(event) => setProjectName(event.target.value)}
            value={projectName}
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-stone-700">
            <MapPinned className="h-4 w-4" />
            Project location
          </span>
          <input
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-stone-500"
            onChange={(event) => setProjectLocation(event.target.value)}
            value={projectLocation}
          />
        </label>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-stone-700">Preferred contact</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {preferredContactOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-3 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-700"
            >
              <input
                checked={preferredContact === option.value}
                name="preferredContact"
                onChange={() => setPreferredContact(option.value)}
                type="radio"
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="mb-2 flex items-center gap-2 text-sm font-medium text-stone-700">
          <MessageSquareQuote className="h-4 w-4" />
          What do you need quoted?
        </span>
        <textarea
          className="min-h-36 w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-stone-500"
          onChange={(event) => setRequestDetails(event.target.value)}
          placeholder="List the products, sizes, quantities, finishes, delivery area, and anything else we should know."
          required
          value={requestDetails}
        />
      </label>

      {error ? (
        <div className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-900">{error}</div>
      ) : null}
      {success ? (
        <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900">{success}</div>
      ) : null}

      <button
        className="inline-flex items-center gap-2 rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        <Send className="h-4 w-4" />
        {pending ? 'Sending request...' : 'Request quote'}
      </button>
    </form>
  )
}
