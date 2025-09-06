import { useState } from 'react';

export default function Navbar() {
  const [menuVisible, setMenuVisible] = useState(false);

  const toggleMenu = () => setMenuVisible(prev => !prev);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-purple-600 text-white shadow-md">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-center p-4 relative">
        
        {/* Logo */}
        <h1 className="text-xl font-semibold mb-2 md:mb-0 md:mr-8">
          Pet-health-services
        </h1>

        {/* Navegación escritorio */}
        <nav className="hidden md:flex gap-6">
          {['Inicio', 'Servicios', 'Contactanos'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="transition-colors duration-200 hover:text-gray-200"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Botón menú móvil */}
        <button
          onClick={toggleMenu}
          className="md:hidden absolute top-4 right-4 text-2xl focus:outline-none"
          aria-label="Toggle menu"
        >
          {menuVisible ? '✕' : '☰'}
        </button>
      </div>

      {/* Menú móvil */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuVisible ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col items-center py-4 space-y-3">
          {['Inicio', 'Servicios', 'Contacto'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="py-2 hover:text-gray-200"
              onClick={() => setMenuVisible(false)}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
