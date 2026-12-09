import { z } from 'zod'

// así espero que vengan los datos del backend
export const productoResumenSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number().nonnegative(),
  discountPercentage: z.number().optional().default(0),
  rating: z.number(),
  thumbnail: z.string().url(),
  category: z.string(),
  brand: z.string().optional(),
  stock: z.number().int(),
})

export const listaProductosSchema = z.object({
  products: z.array(productoResumenSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
})

export const productoSchema = productoResumenSchema.extend({
  description: z.string(),
  images: z.array(z.string()),
  shippingInformation: z.string().optional(),
  warrantyInformation: z.string().optional(),
  reviews: z
    .array(z.object({ rating: z.number(), comment: z.string(), reviewerName: z.string() }))
    .optional()
    .default([]),
})

export const categoriasSchema = z.array(z.object({ slug: z.string(), name: z.string() }))
