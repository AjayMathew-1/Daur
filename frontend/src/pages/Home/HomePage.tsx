import { Link } from 'react-router-dom'
import logoImg from '../../../assets/logo.png'
import { BRAND_PILLARS } from './home.data'
import { PRODUCTS } from './products.data'
import { ProductShowcaseCard } from './ProductShowcaseCard'
import { OwnerSection } from './OwnerSection'

export default function HomePage() {
  const isSingleProduct = PRODUCTS.length === 1

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-[#EAD9C5] bg-linear-to-b from-[#F9ECDE]/85 via-[#FCF6EE] to-[#FCF8F3]">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-22">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Logo Couture Arch Showcase */}
            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="mx-auto max-w-[270px] sm:max-w-[340px] lg:max-w-[390px]">
                <div className="rounded-t-[190px] rounded-b-2xl border border-[#D4B07B]/75 bg-[#F9ECDE] p-3.5 shadow-[0_22px_55px_-18px_rgba(43,27,18,0.16)] sm:p-5">
                  <div className="rounded-t-[176px] rounded-b-xl border border-[#C89D5C]/45 bg-[#F9ECDE] px-4 pt-6 pb-5 text-center sm:px-6 sm:pt-8 sm:pb-6">
                    <img
                      src={logoImg}
                      alt="DAUR — Where Elegance Meets"
                      className="mx-auto aspect-square w-full object-contain mix-blend-multiply"
                    />
                    <div className="mt-2 inline-flex items-center gap-2 border-t border-[#D8B98A]/60 pt-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#8E6535]">
                      <span>Curated by Fida</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Copy & CTAs */}
            <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
              {/* Christmas Offer Pill */}
              <a
                href="#collections"
                className="inline-flex items-center gap-2 rounded-full bg-[#7C1D26] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FFF7ED] shadow-xs transition hover:bg-[#63151D] sm:text-[11px]"
              >
                <span aria-hidden="true">&#127876;</span>
                <span>Christmas Offer &bull; Buy 2 @ &#8377;299</span>
              </a>

              <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#2B1B12] sm:text-5xl lg:text-6xl">
                Where Elegance Meets{' '}
                <span className="italic font-normal text-[#9E733B]">
                  Timeless Grace
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#5E4738] sm:text-base sm:leading-8 lg:mx-0">
                Celebrate the festive season with DAUR Collection. Explore
                handpicked contemporary silhouettes crafted for effortless charm
                and everyday luxury.
              </p>

              {/* CTA Buttons */}
              <div className="mx-auto mt-8 flex max-w-sm flex-col items-stretch justify-center gap-3.5 sm:max-w-none sm:flex-row sm:items-center lg:justify-start">
                <a
                  href="#collections"
                  className="inline-flex min-h-12 items-center justify-center bg-[#7C1D26] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFF7ED] transition-colors hover:bg-[#61151D]"
                >
                  Christmas Offer: Buy 2 @ &#8377;299
                </a>
                <a
                  href="#founder"
                  className="inline-flex min-h-12 items-center justify-center border border-[#C89D5C] bg-[#F9ECDE]/60 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#2B1B12] transition-colors hover:border-[#2B1B12] hover:bg-[#F9ECDE]"
                >
                  Meet Owner Fida
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHRISTMAS OFFER SPOTLIGHT BANNER */}
      <section className="border-b border-[#EAD9C5] bg-[#7C1D26] text-[#FFF7ED]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 text-center sm:flex-row sm:px-8 sm:py-6 sm:text-left lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
            <span className="mx-auto inline-flex w-fit items-center gap-1.5 rounded-full border border-[#F5D0A9]/40 bg-white/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FDE6C4] sm:mx-0">
              &#127876; Festive Sale Live
            </span>
            <p className="mt-2 font-serif text-xl font-medium tracking-wide sm:mt-0 sm:text-2xl">
              Christmas Special Offer &mdash;{' '}
              <span className="font-semibold text-[#FDE6C4] underline decoration-[#FDE6C4]/60 underline-offset-4">
                Buy 2 @ &#8377;299
              </span>
            </p>
          </div>
          <a
            href="#collections"
            className="inline-flex min-h-10 w-full items-center justify-center bg-[#F9ECDE] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7C1D26] transition-colors hover:bg-white sm:w-auto shrink-0"
          >
            Grab Offer Now
          </a>
        </div>
      </section>

      {/* 3. COLLECTION SECTION (Currently displaying Product 1 with 3 views; auto-expands as more products are added) */}
      <section id="collections" className="scroll-mt-24 bg-[#FCF8F3]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#7C1D26]">
              Christmas Collection &bull; Buy 2 @ &#8377;299
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#2B1B12] sm:text-4xl lg:text-5xl">
              Featured Collection
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#6B5344] sm:text-base">
              Tap through the gallery views below to inspect every angle. More
              festive arrivals dropping soon!
            </p>
          </div>

          <div
            className={`mt-12 ${
              isSingleProduct
                ? ''
                : 'grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {PRODUCTS.map((product) => (
              <ProductShowcaseCard
                key={product.id}
                product={product}
                featuredSingle={isSingleProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEET THE OWNER — FIDA */}
      <OwnerSection />

      {/* 5. BRAND PILLARS STRIP */}
      <section className="border-t border-[#EAD9C5] bg-[#FCF8F3]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_PILLARS.map((pillar, index) => (
              <div
                key={pillar.title}
                className="flex flex-col items-center text-center sm:items-start sm:text-left"
              >
                <span className="font-serif text-sm italic text-[#A67C46]">
                  0{index + 1}
                </span>
                <h3 className="mt-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#2B1B12]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#6B5344]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONCIERGE BANNER */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#2B1B12] p-6 text-[#F9ECDE] sm:p-10 lg:p-14">
          <div className="rounded-xl border border-[#C89D5C]/35 px-5 py-10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl text-center lg:text-left">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D8B074] sm:text-[11px]">
                Personal Styling &amp; Direct Orders
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal leading-snug text-[#F9ECDE] sm:text-4xl">
                Grab our Christmas Offer &mdash; Buy 2 @ &#8377;299 directly on WhatsApp
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#DECBB6]">
                Message us on WhatsApp at{' '}
                <a
                  href="https://wa.me/916282588237"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap font-medium text-[#F9ECDE] underline underline-offset-4 hover:text-[#D8B074]"
                >
                  +91 62825 88237
                </a>{' '}
                or follow{' '}
                <a
                  href="https://www.instagram.com/daur_collection/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#F9ECDE] underline underline-offset-4 hover:text-[#D8B074]"
                >
                  @daur_collection
                </a>{' '}
                for new drops.
              </p>
            </div>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <a
                href="https://wa.me/916282588237"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center bg-[#25D366] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1EBE5D]"
              >
                Order on WhatsApp
              </a>
              <Link
                to="/pages/contact"
                className="inline-flex min-h-12 items-center justify-center border border-[#C89D5C]/60 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F9ECDE] transition-colors hover:border-[#F9ECDE]"
              >
                Contact Details
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
