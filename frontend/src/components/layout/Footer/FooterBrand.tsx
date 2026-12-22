import logoImg from '../../../../assets/logo.png'
import type { FooterBrandInfo } from './footer.types'

interface FooterBrandProps {
  brand: FooterBrandInfo
}

export function FooterBrand({ brand }: FooterBrandProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#D4B07B]/70 bg-[#F9ECDE] p-0.5">
          <img
            src={logoImg}
            alt="DAUR — Where Elegance Meets"
            className="h-full w-full rounded-full object-cover object-top"
          />
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2B1B12]">
            {brand.heading}
          </h2>
          {brand.tagline && (
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A67C46]">
              {brand.tagline}
            </p>
          )}
        </div>
      </div>

      <p className="max-w-prose text-sm leading-7 text-[#5E4738] lg:max-w-sm">
        {brand.description}
      </p>
    </div>
  )
}
