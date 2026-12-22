export interface CollectionCategory {
  id: string
  tag: string
  title: string
  description: string
  accentGradient: string
  numeral: string
}

export interface BrandPillar {
  title: string
  description: string
}

export const BRAND_PILLARS: BrandPillar[] = [
  {
    title: 'Fluid Silhouettes',
    description:
      'Breezy drapes and breathable textures crafted for effortless day-to-evening movement.',
  },
  {
    title: 'Artisanal Detailing',
    description:
      'Thoughtful craftsmanship blending heritage Indian touchpoints with modern refinement.',
  },
  {
    title: 'Flattering Comfort',
    description:
      'Tailored cuts designed for travel, resort escapes, and intimate celebrations.',
  },
  {
    title: 'Personal Styling',
    description:
      'Direct sizing guidance and order assistance via Instagram DM or phone concierge.',
  },
]

export const CURATED_COLLECTIONS: CollectionCategory[] = [
  {
    id: 'coords',
    numeral: '01',
    tag: 'Effortless Daywear',
    title: 'Breezy Co-ord Sets',
    description:
      'Refined two-piece ensembles tailored in soft, movement-friendly fabrics for modern wardrobes.',
    accentGradient: 'from-[#F9ECDE] via-[#F3DEC7] to-[#EAD0B3]',
  },
  {
    id: 'kaftans',
    numeral: '02',
    tag: 'Resort Luxury',
    title: 'Flowing Kaftans',
    description:
      'Relaxed, graceful silhouettes with delicate accents made for sun-drenched getaways.',
    accentGradient: 'from-[#F6E6D4] via-[#EFE0CE] to-[#E5CCB0]',
  },
  {
    id: 'dresses',
    numeral: '03',
    tag: 'Timeless Grace',
    title: 'Occasion Dresses',
    description:
      'Feminine, contemporary dresses crafted to transition seamlessly into evening soirées.',
    accentGradient: 'from-[#FAF0E4] via-[#F2DFCA] to-[#E7CBB0]',
  },
  {
    id: 'fusion',
    numeral: '04',
    tag: 'Contemporary Craft',
    title: 'Festive Fusion Edit',
    description:
      'Signature statement pieces where subtle Indian artistry meets effortless modern luxury.',
    accentGradient: 'from-[#F5E4D0] via-[#ECD5BC] to-[#DFC2A3]',
  },
]
