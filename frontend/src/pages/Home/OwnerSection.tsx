import { OWNER_PROFILE } from './products.data'

export function OwnerSection() {
  return (
    <section
      id="founder"
      className="scroll-mt-24 border-t border-[#EAD9C5] bg-[#FAF3EA]"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Owner Portrait (Fida) */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[300px] sm:max-w-[360px]">
              <div className="rounded-t-[180px] rounded-b-2xl border border-[#D4B07B]/80 bg-[#F9ECDE] p-3 shadow-[0_20px_50px_-20px_rgba(43,27,18,0.2)] sm:p-4">
                <div className="overflow-hidden rounded-t-[168px] rounded-b-xl border border-[#C89D5C]/50">
                  <img
                    src={OWNER_PROFILE.image}
                    alt={`${OWNER_PROFILE.name} — ${OWNER_PROFILE.role}`}
                    className="aspect-4/5 w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Founder Story */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C46]">
              Meet The Owner
            </p>

            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#2B1B12] sm:text-5xl">
              {OWNER_PROFILE.name}
            </h2>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-[#7D604B]">
              {OWNER_PROFILE.role}
            </p>

            <blockquote className="mx-auto mt-6 max-w-xl border-l-0 border-[#C89D5C] font-serif text-xl italic leading-relaxed text-[#432B1E] sm:text-2xl lg:mx-0 lg:border-l-2 lg:pl-5">
              &ldquo;{OWNER_PROFILE.quote}&rdquo;
            </blockquote>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#5E4738] sm:text-base sm:leading-8 lg:mx-0">
              {OWNER_PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="https://www.instagram.com/daur_collection/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center bg-[#2B1B12] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F9ECDE] transition-colors hover:bg-[#432B1E] sm:w-auto"
              >
                Connect with {OWNER_PROFILE.name} on Instagram
              </a>
              <a
                href="https://wa.me/916282588237"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center border border-[#C89D5C] bg-[#FCF8F3] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#2B1B12] transition-colors hover:border-[#2B1B12] sm:w-auto"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
