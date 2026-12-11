import { z } from 'zod'

const productImageSchema = z.string().trim().max(900_000).refine((value) => {
  if (/^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)) return true
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol)
  } catch {
    return false
  }
})

export const productSchema = z.object({
  // Accept URL keys entered as ordinary words and normalize them before storage.
  // This keeps the form forgiving while preserving a stable URL-safe key.
  id: z.string().trim().toLowerCase().transform((value) => value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')).pipe(z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80)),
  name: z.string().trim().min(2).max(80),
  category: z.string().trim().min(2).max(80),
  summary: z.string().trim().min(8).max(240),
  description: z.string().trim().min(8).max(1500),
  image: productImageSchema,
  images: z.array(productImageSchema).min(1).max(5).optional(),
  imageAlt: z.string().trim().min(2).max(160),
  price: z.number().nonnegative().max(1_000_000_000),
  icon: z.string().trim().min(1).max(12),
  points: z.array(z.string().trim().min(2).max(180)).min(1).max(6),
  isActive: z.boolean().default(true)
})

export const enquiryStatusSchema = z.object({
  status: z.enum(['new', 'in_progress', 'resolved']),
  adminNote: z.string().trim().max(1000).optional().default('')
})

export const orderStatusSchema = z.object({
  status: z.enum(['pending', 'in_review', 'quoted', 'confirmed', 'completed', 'cancelled']),
  adminNote: z.string().trim().max(1000).optional().default(''),
  quoteAmount: z.number().nonnegative().max(1_000_000_000).nullable().optional()
}).refine((order) => !['quoted', 'completed'].includes(order.status) || order.quoteAmount != null, {
  message: 'Enter a quote amount before marking this request quoted or completed.',
  path: ['quoteAmount']
})

export const customerStatusSchema = z.object({ isActive: z.boolean() })
