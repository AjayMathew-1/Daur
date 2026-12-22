import type { SocialLink } from './footer.types'

interface FooterBottomProps {
  copyrightBrand: string
  socials: SocialLink[]
}

export function FooterBottom({ copyrightBrand, socials }: FooterBottomProps) {
  const currentYear = new Date().getFullYear()

  return (
    <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t border-[#E6D4BE]/80 pt-6 text-center text-xs text-[#7A6150] sm:mt-12 sm:flex-row sm:pt-8 sm:text-left">
      <p>
        &copy; {currentYear} {copyrightBrand}. All rights reserved.
      </p>

      {socials.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-end">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 uppercase tracking-[0.14em] text-[#7A6150] transition-colors hover:text-[#2B1B12]"
            >
              {social.name}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
