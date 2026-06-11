import { useState } from "react"
import { GameCard } from "../../components/games/GameCard"


// con un arreglo puse los juegos con sus valores predeterminados.
const games = [
  { title: "Cyberpunk 2077", genre: "RPG", price: 39, available: true },
  { title: "Elden Ring", genre: "Action RPG", price: 49.99, available: false },
  { title: "Stardew Valley", genre: "Simulation", price: 14.12, available: true },
]

// Mis variables de estado.
export const CatalogPage = () => {
  const [cartCount, setCartCount] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);
  const [showCart, setShowCart] = useState(false);

  return (
    <div className="p-4">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => {
            setCartCount(prev => prev + 1);
            setTotalSpent(prev => prev + 59.99);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Agregar al carrito (+$59.99)
        </button>
        <button
          onClick={() => {
            setCartCount(0);
            setTotalSpent(0);
          }}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Vaciar carrito
        </button>
        <button
          onClick={() => setShowCart(prev => !prev)}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Ver resumen
        </button>
      </div>

      {/* aqui uso la condicion sobre el showCart para esconder o no el resumen. */}
      {showCart && (
        <div className="bg-gray-100 p-4 rounded mb-4">
          <p>Juegos en carrito: {cartCount}</p>
          <p>Total a pagar: ${totalSpent.toFixed(2)}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {games.map((game) => (
          <GameCard
            key={game.title}
            title={game.title}
            genre={game.genre}
            price={game.price}
            available={game.available}
          />
        ))}
      </div>
    </div>
  )
}
