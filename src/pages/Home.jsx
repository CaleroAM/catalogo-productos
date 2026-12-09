import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="rounded-3xl bg-gradient-to-br from-marca to-fuchsia-500 px-8 py-16 text-white">
      <h1 className="text-4xl font-bold md:text-5xl">Todo lo que buscas, en un solo lugar</h1>
      <p className="mt-4 max-w-xl text-lg text-white/90">
        Explora cientos de productos, compáralos y guarda tus favoritos.
      </p>
      <Link to="/catalogo" className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-marca hover:bg-white/90">
        Ver catálogo
      </Link>
    </section>
  )
}
