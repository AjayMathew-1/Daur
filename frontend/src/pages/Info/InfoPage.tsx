import { Link, useParams } from 'react-router-dom'
import { footerData } from '../../components/layout/Footer/footer.data'
import { OWNER_PROFILE } from '../Home/products.data'

const PAGE_CONTENT: Record<string, { title: string; subtitle: string }> = {
  'about-us': {
    title: 'About Us',
    subtitle: OWNER_PROFILE.bio,
  },
  contact: {
    title: 'Contact Us',
    subtitle:
      'Reach out to Daur Collection via phone or connect with us on Instagram.',
  },
  'sizing-chart': {
    title: 'Size Chart',
    subtitle:
      'Placeholder page for garment measurements and fit guidance.',
  },
  'shipping-and-returns': {
    title: 'Shipping & Return Policy',
    subtitle:
      'Placeholder page for dispatch timelines, delivery partners, and return eligibility.',
  },
  'terms-and-conditions': {
    title: 'Terms & Conditions',
    subtitle:
      'Placeholder page for store terms of service and usage policies.',
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle:
      'Placeholder page for how customer information is collected and protected.',
  },
}

export default function InfoPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const page = PAGE_CONTENT[slug] ?? {
    title: slug.replace(/-/g, ' '),
    subtitle: 'Placeholder page content.',
  }

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <Link
        to="/"
        className="text-xs font-medium uppercase tracking-[0.16em] text-stone-500 transition-colors hover:text-stone-900"
      >
        &larr; Back to Home
      </Link>
      <h1 className="mt-6 text-3xl font-light capitalize tracking-tight text-stone-900">
        {page.title}
      </h1>
      <p className="mt-4 text-sm leading-7 text-stone-600">{page.subtitle}</p>

      {slug === 'about-us' && (
        <div className="mt-10 flex flex-col items-center gap-6 rounded-2xl border border-[#E6D4BE] bg-[#FAF3EA] p-6 sm:flex-row sm:p-8">
          <img
            src={OWNER_PROFILE.image}
            alt={`${OWNER_PROFILE.name} — ${OWNER_PROFILE.role}`}
            className="h-44 w-36 shrink-0 rounded-xl border border-[#D4B07B]/70 object-cover object-top"
          />
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C46]">
              Meet The Owner
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-[#2B1B12]">
              {OWNER_PROFILE.name}
            </h2>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7D604B]">
              {OWNER_PROFILE.role}
            </p>
            <p className="mt-3 font-serif text-lg italic text-[#432B1E]">
              &ldquo;{OWNER_PROFILE.quote}&rdquo;
            </p>
          </div>
        </div>
      )}

      {slug === 'contact' && (
        <div className="mt-8 space-y-3 border-t border-stone-200 pt-6 text-sm text-stone-700">
          <p>
            <span className="font-medium text-stone-900">Instagram: </span>
            <a
              href={footerData.contact.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-stone-950"
            >
              {footerData.contact.instagram.handle}
            </a>
          </p>
          <p>
            <span className="font-medium text-stone-900">WhatsApp: </span>
            <a
              href={footerData.contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-stone-950"
            >
              {footerData.contact.whatsapp.display}
            </a>
          </p>
          {footerData.contact.phones.map((phone) => (
            <p key={phone.tel}>
              <span className="font-medium text-stone-900">{phone.label}: </span>
              <a
                href={`tel:${phone.tel}`}
                className="underline underline-offset-4 hover:text-stone-950"
              >
                {phone.display}
              </a>
            </p>
          ))}
        </div>
      )}
    </section>
  )
}
