import { Link } from "react-router-dom"

export const HomePage = () => {
  return (

    // Presentacion de la home page.
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Bienvenido a GameStore</h1>
      <div className="flex gap-4 mb-4">
        <div className="bg-blue-100 p-4 rounded shadow">
          <p className="text-lg font-semibold">Juegos disponibles</p>
          <p className="text-3xl font-bold">120</p>
        </div>
        <div className="bg-green-100 p-4 rounded shadow">
          <p className="text-lg font-semibold">Ofertas activas</p>
          <p className="text-3xl font-bold">15</p>
        </div>
      </div>

      {/* enlace para ir a catalogos. */}
      <Link
        to="/catalog"
        className="inline-block bg-blue-500 text-white px-4 py-2 rounded"
      >
        Ir al catálogo
      </Link>
    </div>
  )
}
