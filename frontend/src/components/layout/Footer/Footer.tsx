import { footerData } from './footer.data'
import { FooterBrand } from './FooterBrand'
import { FooterLinkColumn } from './FooterLinkColumn'
import { FooterContact } from './FooterContact'
import { FooterNewsletter } from './FooterNewsletter'
import { FooterBottom } from './FooterBottom'

export default function Footer() {
  return (
    <footer className="w-full overflow-x-hidden border-t border-[#E6D4BE] bg-[#F8EFE4] text-[#2B1B12]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 divide-y divide-[#E6D4BE]/80 md:grid-cols-2 md:gap-10 md:divide-y-0 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: About Brand */}
          <div className="pb-8 md:pb-0 lg:col-span-4">
            <FooterBrand brand={footerData.brand} />
          </div>

          {/* Column 2: Navigation Link Columns (Need Help?) */}
          {footerData.sections.map((section) => (
            <div key={section.title} className="py-6 md:py-0 lg:col-span-2">
              <FooterLinkColumn section={section} />
            </div>
          ))}

          {/* Column 3: Instagram, WhatsApp & Phone Contact */}
          <div className="py-6 md:py-0 lg:col-span-3">
            <FooterContact contact={footerData.contact} />
          </div>

          {/* Column 4: Newsletter Signup */}
          <div className="pt-8 md:pt-0 lg:col-span-3">
            <FooterNewsletter newsletter={footerData.newsletter} />
          </div>
        </div>

        <FooterBottom
          copyrightBrand={footerData.copyrightBrand}
          socials={footerData.socials}
        />
      </div>
    </footer>
  )
}
