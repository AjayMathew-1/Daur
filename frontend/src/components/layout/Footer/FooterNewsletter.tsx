import { useState, type FormEvent } from 'react'
import type { FooterNewsletterConfig } from './footer.types'

interface FooterNewsletterProps {
  newsletter: FooterNewsletterConfig
}

export function FooterNewsletter({ newsletter }: FooterNewsletterProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <div className="space-y-3.5 sm:space-y-4">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-900">
        {newsletter.heading}
      </h2>
      <p className="text-sm leading-6 text-stone-600">
        {newsletter.description}
      </p>

      <form onSubmit={handleSubmit} className="space-y-3 pt-1">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <label htmlFor="footer-newsletter-email" className="sr-only">
            Email address
          </label>
          {/* text-base on mobile prevents iOS Safari auto-zoom on focus */}
          <input
            id="footer-newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (submitted) setSubmitted(false)
            }}
            placeholder={newsletter.placeholder}
            className="min-h-11 w-full min-w-0 flex-1 border border-[#DCC6AC] bg-[#FCF8F3] px-4 py-2.5 text-base text-[#2B1B12] placeholder:text-[#9A826F] transition-colors focus:border-[#2B1B12] focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            className="min-h-11 w-full shrink-0 bg-[#2B1B12] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F9ECDE] transition-colors hover:bg-[#432B1E] sm:w-auto cursor-pointer"
          >
            {newsletter.buttonText}
          </button>
        </div>

        {submitted && (
          <p className="text-xs font-medium text-emerald-700">
            Thank you for subscribing to our newsletter!
          </p>
        )}
      </form>
    </div>
  )
}
