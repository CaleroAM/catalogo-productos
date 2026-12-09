import { z } from 'zod'

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, 'El usuario debe tener al menos 3 caracteres')
    .regex(/^[a-zA-Z0-9_.]+$/, 'Solo letras, números, punto y guion bajo'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

export const checkoutSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, 'Escribe tu nombre completo')
    .regex(/^[a-zA-ZÀ-ÿ\s]+$/, 'El nombre solo puede llevar letras'),
  email: z.string().trim().email('Escribe un correo válido'),
  telefono: z.string().regex(/^\d{10}$/, 'El teléfono debe tener 10 dígitos'),
  direccion: z.string().trim().min(10, 'Escribe la dirección completa (calle, número, colonia)'),
  cp: z.string().regex(/^\d{5}$/, 'El código postal tiene 5 dígitos'),
  pago: z.enum(['efectivo', 'transferencia', 'tienda'], { message: 'Elige un método de pago' }),
  terminos: z.literal(true, { message: 'Debes aceptar los términos para continuar' }),
})

export const busquedaSchema = z.object({
  q: z.string().trim().max(50, 'La búsqueda es muy larga (máx. 50 caracteres)'),
})
