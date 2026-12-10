import { useState, type FormEvent } from 'react'
import { waters } from '../data/waters'
import { getReportEndpoint } from '../config/reportForm'
import { useWaters } from '../i18n/content'
import { reportSpeciesValues, translateTerm } from '../i18n/glossary'
import { useLocale } from '../i18n/LocaleProvider'
import { useMessages } from '../i18n/messages'

export default function ReportForm() {
  const messages = useMessages()
  const locale = useLocale()
  const localizedWaters = useWaters()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    location: '',
    species: '',
    title: '',
    message: '',
  })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const endpoint = getReportEndpoint()
    if (!endpoint) {
      setError(messages.form.unconfigured)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          location: form.location,
          species: form.species,
          title: form.title.trim(),
          message: form.message.trim(),
          _subject: messages.form.subject(form.title.trim(), form.location),
        }),
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      setSubmitted(true)
      setForm({ name: '', email: '', location: '', species: '', title: '', message: '' })
    } catch {
      setError(messages.form.failed)
    } finally {
      setLoading(false)
    }
  }

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  if (submitted) {
    return (
      <div
        className="rounded-sm border border-forest-light/50 bg-forest/20 p-8 text-center"
        role="status"
      >
        <p className="font-serif text-xl text-cream">{messages.form.thanksTitle}</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-cream/65">
          {messages.form.thanksText}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold tracking-wide text-sand uppercase transition-colors hover:text-cream"
        >
          {messages.form.another}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="report-name" className="mb-2 block text-xs font-semibold tracking-wide text-sand uppercase">
            {messages.form.name}
          </label>
          <input
            id="report-name"
            type="text"
            name="name"
            required
            disabled={loading}
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
            className="w-full rounded-sm border border-white/10 bg-charcoal px-4 py-3 text-sm text-cream placeholder:text-cream/30 focus:border-sand/40 focus:outline-none disabled:opacity-60"
            placeholder={messages.form.namePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="report-email" className="mb-2 block text-xs font-semibold tracking-wide text-sand uppercase">
            {messages.form.email}
          </label>
          <input
            id="report-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            disabled={loading}
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            className="w-full rounded-sm border border-white/10 bg-charcoal px-4 py-3 text-sm text-cream placeholder:text-cream/30 focus:border-sand/40 focus:outline-none disabled:opacity-60"
            placeholder={messages.form.emailPlaceholder}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="report-location" className="mb-2 block text-xs font-semibold tracking-wide text-sand uppercase">
            {messages.form.place}
          </label>
          <select
            id="report-location"
            name="location"
            required
            disabled={loading}
            value={form.location}
            onChange={(event) => updateField('location', event.target.value)}
            className="w-full rounded-sm border border-white/10 bg-charcoal px-4 py-3 text-sm text-cream focus:border-sand/40 focus:outline-none disabled:opacity-60"
          >
            <option value="">{messages.form.chooseWater}</option>
            {waters.map((water) => (
              <option key={water.id} value={water.name}>
                {localizedWaters.find((item) => item.id === water.id)?.name ?? water.name}
              </option>
            ))}
            <option value="Annat">{messages.form.otherWater}</option>
          </select>
        </div>
        <div>
          <label htmlFor="report-species" className="mb-2 block text-xs font-semibold tracking-wide text-sand uppercase">
            {messages.form.species}
          </label>
          <select
            id="report-species"
            name="species"
            required
            disabled={loading}
            value={form.species}
            onChange={(event) => updateField('species', event.target.value)}
            className="w-full rounded-sm border border-white/10 bg-charcoal px-4 py-3 text-sm text-cream focus:border-sand/40 focus:outline-none disabled:opacity-60"
          >
            <option value="">{messages.form.chooseSpecies}</option>
            {reportSpeciesValues.map((species) => (
              <option key={species} value={species}>
                {translateTerm(species, locale)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="report-title" className="mb-2 block text-xs font-semibold tracking-wide text-sand uppercase">
          {messages.form.heading}
        </label>
        <input
          id="report-title"
          type="text"
          name="title"
          required
          disabled={loading}
          value={form.title}
          onChange={(event) => updateField('title', event.target.value)}
          className="w-full rounded-sm border border-white/10 bg-charcoal px-4 py-3 text-sm text-cream placeholder:text-cream/30 focus:border-sand/40 focus:outline-none disabled:opacity-60"
          placeholder={messages.form.headingPlaceholder}
        />
      </div>

      <div>
        <label htmlFor="report-message" className="mb-2 block text-xs font-semibold tracking-wide text-sand uppercase">
          {messages.form.report}
        </label>
        <textarea
          id="report-message"
          name="message"
          required
          rows={5}
          disabled={loading}
          value={form.message}
          onChange={(event) => updateField('message', event.target.value)}
          className="w-full resize-y rounded-sm border border-white/10 bg-charcoal px-4 py-3 text-sm text-cream placeholder:text-cream/30 focus:border-sand/40 focus:outline-none disabled:opacity-60"
          placeholder={messages.form.reportPlaceholder}
        />
      </div>

      {error && (
        <p className="text-sm text-red-300/90" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-8 py-3.5 text-sm font-semibold tracking-wide text-cream uppercase transition-colors hover:bg-forest-light disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {loading ? messages.form.sending : messages.form.submit}
      </button>
    </form>
  )
}
