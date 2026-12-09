export interface CatalogProduct {
  id: string
  number: string
  name: string
  category: string
  summary: string
  description: string
  image: string
  images?: string[]
  imageAlt: string
  price?: number
  icon: string
  points: string[]
  isActive?: boolean
}

export const defaultProducts: CatalogProduct[] = [
  {
    id: 'fertiliser',
    number: '01',
    name: 'Fertiliser',
    category: 'SOIL & CROP NUTRITION',
    summary: 'Support your soil and crops with fertiliser options for your farm.',
    description: 'The right fertiliser depends on your crop, soil and growing conditions. Contact SURHUM AGRO to ask which types and pack sizes are currently available.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Healthy young plants growing in rich soil',
    icon: '🌱',
    points: ['Ask about available fertiliser types', 'Check current pack sizes and stock', 'Get in touch with our team for product enquiries']
  },
  {
    id: 'water-pump',
    number: '02',
    name: 'Water pumps',
    category: 'WATER & IRRIGATION',
    summary: 'Explore water pump options for moving water around your farm.',
    description: 'Water pumps can support different farm water needs. Contact our team with details about your water source and intended use so you can ask about available options.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Flowing water in a mountain landscape',
    icon: '💧',
    points: ['Ask about available pump options', 'Share your water source and intended use', 'Confirm specifications and stock with our team']
  },
  {
    id: 'drip-irrigation-pipes',
    number: '03',
    name: 'Drip irrigation pipes',
    category: 'WATER & IRRIGATION',
    summary: 'Find drip irrigation supplies for watering crops along your rows.',
    description: 'Drip irrigation pipes help deliver water close to plants. Ask SURHUM AGRO about available pipe sizes, fittings and options for your irrigation setup.',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Rows of crops growing on a farm',
    icon: '〰️',
    points: ['Ask about pipe sizes in stock', 'Check for compatible fittings', 'Discuss what your irrigation layout needs']
  },
  {
    id: 'insecticides-pesticides',
    number: '04',
    name: 'Insecticides & pesticides',
    category: 'CROP PROTECTION',
    summary: 'Ask about crop protection products available for your farm.',
    description: 'Crop protection choices depend on the crop and pest concerned. Contact our team to ask about available products. Always read and follow the product label and local agricultural guidance.',
    image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Green leaves on a healthy plant',
    icon: '🛡️',
    points: ['Tell us which crop you are protecting', 'Ask about current product availability', 'Follow the product label and local guidance']
  }
]
