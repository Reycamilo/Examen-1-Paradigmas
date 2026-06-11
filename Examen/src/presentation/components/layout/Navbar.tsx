import { useState } from 'react'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(prev => !prev);

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="flex items-center justify-between">
        <span className="font-bold">GameStore</span>
        <div className="hidden md:flex gap-4">
          <Link to="/">Inicio</Link>
          <Link to="/catalog">Catálogo</Link>
        </div>

        {/* Menu mobile */}
        <button onClick={toggleMenu} className="md:hidden">
          Menu
        </button>
      </div>
      {isMenuOpen && (
        <div className="flex flex-col gap-2 mt-2 md:hidden">
          <Link to="/" onClick={toggleMenu}>Inicio</Link>
          <Link to="/catalog" onClick={toggleMenu}>Catálogo</Link>
        </div>
      )}
    </nav>
  )
}
