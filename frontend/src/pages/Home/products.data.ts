import ownerImg from '../../../assets/owner.png'
import pro1Main from '../../../assets/pro1.jfif'
import pro1Front from '../../../assets/pro1.2.jfif'
import pro1Back from '../../../assets/pro1.3.jfif'

export interface ProductImage {
  src: string
  alt: string
  label: string
}

export interface ProductItem {
  id: string
  name: string
  category: string
  offerTag: string
  price: number
  originalPrice?: number
  description: string
  highlights: string[]
  images: ProductImage[]
  whatsappNumber: string
}

export interface OwnerProfile {
  name: string
  role: string
  image: string
  quote: string
  bio: string
}

// Add remaining products to this array whenever new data arrives — the Collection section adapts automatically.
export const PRODUCTS: ProductItem[] = [
  {
    id: 'daur-pro-1',
    name: 'Blush Pink Bow-Back Peplum Top',
    category: 'Christmas Special Edit',
    offerTag: 'Christmas Offer • Buy 2 @ ₹299',
    price: 299,
    description:
      'A graceful V-neck camisole peplum top in soft pastel blush pink, finished with princess-seam tailoring in front and a statement tie-back bow.',
    highlights: [
      'Flattering flared peplum waist silhouette',
      'Signature tie-back bow with flowing ribbons',
      'Soft, breathable fabric for effortless comfort',
    ],
    images: [
      {
        src: pro1Main,
        alt: 'Blush Pink Bow-Back Peplum Top — Model View',
        label: 'Look 1',
      },
      {
        src: pro1Front,
        alt: 'Blush Pink Bow-Back Peplum Top — Front Detail',
        label: 'Front',
      },
      {
        src: pro1Back,
        alt: 'Blush Pink Bow-Back Peplum Top — Back Bow Detail',
        label: 'Back Bow',
      },
    ],
    whatsappNumber: '916282588237',
  },
]

export const OWNER_PROFILE: OwnerProfile = {
  name: 'Fida',
  role: 'Founder & Owner, DAUR Collection',
  image: ownerImg,
  quote: 'Elegance should feel effortless, personal, and accessible for every occasion.',
  bio: 'Founded by Fida, DAUR Collection brings together handpicked contemporary silhouettes, graceful everyday essentials, and festive styles curated with warmth and care. Every piece is selected to make you feel confident, comfortable, and effortlessly stylish.',
}
