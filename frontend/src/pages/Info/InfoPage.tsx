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
      'Reach out to DAUR Collection directly on WhatsApp, phone, or Instagram for orders, sizing guidance, and festive offers.',
  },
  'sizing-chart': {
    title: 'Size Chart',
    subtitle:
      'Standard Indian garment measurements (in inches) to help you choose your most comfortable fit. Need personal sizing help? Message us on WhatsApp.',
  },
  'shipping-and-returns': {
    title: 'Shipping & Return Policy',
    subtitle:
      'Orders are carefully packed and dispatched promptly across India. For return or exchange assistance regarding damaged or incorrect items, please contact us on WhatsApp within 48 hours of delivery with an unboxing video.',
  },
  'terms-and-conditions': {
    title: 'Terms & Conditions',
    subtitle:
      'All designs, prices, and promotional offers (including festive bundles) on DAUR Collection are subject to availability. Slight variations in colour may occur due to lighting and screen settings.',
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle:
      'DAUR Collection respects your privacy. Contact details shared with us via WhatsApp, phone, Instagram, or our newsletter are used solely to fulfill your orders and share collection updates.',
  },
}

export default function InfoPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const page = PAGE_CONTENT[slug] ?? {
    title: slug.replace(/-/g, ' '),
    subtitle: 'Explore DAUR Collection — Where Elegance Meets.',
  }

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <Link
        to="/"
        className="text-xs font-medium uppercase tracking-[0.16em] text-[#7D604B] transition-colors hover:text-[#2B1B12]"
      >
        &larr; Back to Home
      </Link>
      <h1 className="mt-6 font-serif text-3xl font-medium capitalize tracking-tight text-[#2B1B12] sm:text-4xl">
        {page.title}
      </h1>
      <p className="mt-4 text-sm leading-7 text-[#5E4738] sm:text-base">
        {page.subtitle}
      </p>

      {slug === 'about-us' && (
        <div className="mt-10 flex flex-col items-center gap-6 rounded-2xl border border-[#E6D4BE] bg-[#FAF3EA] p-6 sm:flex-row sm:p-8">
          <img
            src={OWNER_PROFILE.image}
            alt={`${OWNER_PROFILE.name} — ${OWNER_PROFILE.role}`}
            className="h-44 w-36 shrink-0 rounded-xl border border-[#D4B07B]/70 object-cover object-top"
          />
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C46]">
              Meet the Owner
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

      {slug === 'sizing-chart' && (
        <div className="mt-8 overflow-x-auto rounded-xl border border-[#E6D4BE] bg-white">
          <table className="w-full min-w-[320px] text-left text-sm text-[#3D291E]">
            <thead className="border-b border-[#E6D4BE] bg-[#FAF3EA] text-xs uppercase tracking-[0.14em] text-[#2B1B12]">
              <tr>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Bust (in)</th>
                <th className="px-4 py-3">Waist (in)</th>
                <th className="px-4 py-3">Hip (in)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE2D2]">
              <tr>
                <td className="px-4 py-3 font-medium">XS</td>
                <td className="px-4 py-3">32</td>
                <td className="px-4 py-3">26</td>
                <td className="px-4 py-3">35</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">S</td>
                <td className="px-4 py-3">34</td>
                <td className="px-4 py-3">28</td>
                <td className="px-4 py-3">37</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">M</td>
                <td className="px-4 py-3">36</td>
                <td className="px-4 py-3">30</td>
                <td className="px-4 py-3">39</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">L</td>
                <td className="px-4 py-3">38</td>
                <td className="px-4 py-3">32</td>
                <td className="px-4 py-3">41</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">XL</td>
                <td className="px-4 py-3">40</td>
                <td className="px-4 py-3">34</td>
                <td className="px-4 py-3">43</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {slug === 'contact' && (
        <div className="mt-8 space-y-3 border-t border-[#E6D4BE] pt-6 text-sm text-[#4A3528]">
          <p>
            <span className="font-medium text-[#2B1B12]">Instagram: </span>
            <a
              href={footerData.contact.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#2B1B12]"
            >
              {footerData.contact.instagram.handle}
            </a>
          </p>
          <p>
            <span className="font-medium text-[#2B1B12]">WhatsApp: </span>
            <a
              href={footerData.contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#2B1B12]"
            >
              {footerData.contact.whatsapp.display}
            </a>
          </p>
          {footerData.contact.phones.map((phone) => (
            <p key={phone.tel}>
              <span className="font-medium text-[#2B1B12]">{phone.label}: </span>
              <a
                href={`tel:${phone.tel}`}
                className="underline underline-offset-4 hover:text-[#2B1B12]"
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
