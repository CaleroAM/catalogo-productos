export const precio = (n) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'USD' }).format(n)

export const precioConDescuento = (p) => p.price * (1 - (p.discountPercentage || 0) / 100)

export const nombreCategoria = (slug) =>
  slug.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase())
