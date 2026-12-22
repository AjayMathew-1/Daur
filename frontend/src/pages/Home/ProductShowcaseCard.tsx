import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ProductItem } from './products.data'

interface ProductShowcaseCardProps {
  product: ProductItem
  featuredSingle?: boolean
}

export function ProductShowcaseCard({
  product,
  featuredSingle = false,
}: ProductShowcaseCardProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = product.images[activeIndex] ?? product.images[0]

  const whatsappMessage = encodeURIComponent(
    `Hi DAUR Collection! I would like to order "${product.name}" under the Christmas Offer (Buy 2 @ ₹${product.price}).`,
  )
  const whatsappOrderUrl = `https://wa.me/${product.whatsappNumber}?text=${whatsappMessage}`

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1))
  }

  return (
    <article
      className={`overflow-hidden rounded-2xl border border-[#E5D1B8] bg-white shadow-[0_18px_48px_-20px_rgba(43,27,18,0.14)] ${
        featuredSingle
          ? 'mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12'
          : 'flex flex-col'
      }`}
    >
      {/* Image Gallery Column */}
      <div
        className={`bg-[#FAF2E8] p-4 sm:p-6 ${
          featuredSingle ? 'lg:col-span-6' : ''
        }`}
      >
        {/* Main Active Image */}
        <div className="relative overflow-hidden rounded-xl border border-[#E8D6C0] bg-[#F9ECDE]">
          {/* Christmas Offer Badge */}
          <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#7C1D26] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFF7ED] shadow-md">
            <span aria-hidden="true">&#10024;</span>
            <span>{product.offerTag}</span>
          </div>

          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className="aspect-4/5 w-full object-cover object-top transition-all duration-300"
          />

          {/* Prev / Next Arrows if multiple angles exist */}
          {product.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous product image"
                className="absolute top-1/2 left-2.5 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#2B1B12] shadow-sm backdrop-blur-xs transition hover:bg-white cursor-pointer"
              >
                &#8249;
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next product image"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#2B1B12] shadow-sm backdrop-blur-xs transition hover:bg-white cursor-pointer"
              >
                &#8250;
              </button>
            </>
          )}
        </div>

        {/* 3-Angle Thumbnails (pro1, pro1.2, pro1.3) */}
        {product.images.length > 1 && (
          <div className="mt-3.5 grid grid-cols-3 gap-2.5 sm:gap-3">
            {product.images.map((img, idx) => {
              const isSelected = idx === activeIndex
              return (
                <button
                  key={img.label + idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${img.label}`}
                  className={`group relative overflow-hidden rounded-lg border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#2B1B12] ring-2 ring-[#2B1B12]/20'
                      : 'border-[#E2CEB6] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="aspect-square w-full object-cover object-top"
                  />
                  <span className="block bg-[#FCF7F0]/95 py-1 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3D291E]">
                    {img.label}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Product Info & Buy @ ₹299 Column */}
      <div
        className={`flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${
          featuredSingle ? 'lg:col-span-6' : 'flex-1'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C46]">
              {product.category}
            </span>
          </div>

          <h3 className="mt-2.5 font-serif text-3xl font-medium text-[#2B1B12] sm:text-4xl">
            {product.name}
          </h3>

          {/* Christmas Offer Price Block */}
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-[#F0D5C8] bg-[#FFF8F3] px-4 py-3.5">
            <span className="font-serif text-3xl font-semibold text-[#7C1D26] sm:text-4xl">
              Buy 2 @ &#8377;{product.price}
            </span>
            <span className="rounded-full bg-[#7C1D26]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7C1D26]">
              Christmas Offer
            </span>
          </div>

          <p className="mt-5 text-sm leading-7 text-[#5E4738] sm:text-base">
            {product.description}
          </p>

          {/* Product Highlights */}
          <ul className="mt-5 space-y-2 border-t border-[#EFE2D2] pt-5 text-sm text-[#4A3528]">
            {product.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B5894E]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 space-y-3 border-t border-[#EFE2D2] pt-6">
          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 w-full items-center justify-center gap-2.5 bg-[#25D366] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-xs transition-colors hover:bg-[#1EBE5D]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.66-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
            </svg>
            <span>Buy 2 @ &#8377;{product.price} on WhatsApp</span>
          </a>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href="https://www.instagram.com/daur_collection/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center border border-[#C89D5C] bg-[#FCF7F0] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2B1B12] transition-colors hover:bg-[#2B1B12] hover:text-[#F9ECDE]"
            >
              DM @daur_collection
            </a>
            <Link
              to="/pages/sizing-chart"
              className="inline-flex min-h-11 items-center justify-center border border-[#E2CEB6] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C4435] transition-colors hover:border-[#2B1B12] hover:text-[#2B1B12]"
            >
              Check Size Chart
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
