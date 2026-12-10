import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaMoon, FaSun, FaUser, FaSignOutAlt } from 'react-icons/fa';
import logo from '../assets/logocar.png';

export default function Navbar({ darkMode, setDarkMode, user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: '/', label: 'Strona główna' },
    { to: '/cars', label: 'Samochody' },
    { to: '/bookings', label: 'Moje rezerwacje' },
    { to: '/contact', label: 'Kontakt' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/95 backdrop-blur border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="CarZones" className="h-8 w-auto object-contain" />
          <span className="text-xl font-bold text-gray-900 dark:text-white tracking-wide">
            Car<span className="text-orange-500">Zones</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition ${
                location.pathname === link.to
                  ? 'text-orange-500 font-semibold'
                  : 'text-gray-700 dark:text-gray-300 hover:text-orange-500'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Przyciski: Tryb ciemny i Logowanie */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-yellow-400 cursor-pointer"
            title="Zmień motyw"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          {user ? (
            <button
              onClick={onLogout}
              className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600 cursor-pointer"
            >
              <FaSignOutAlt /> Wyloguj
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600"
            >
              <FaUser /> Zaloguj
            </Link>
          )}
        </div>

        {/* Przycisk menu na telefonie */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-gray-700 dark:text-gray-200"
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Rozwijane menu na telefonie */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white dark:bg-gray-900 border-t dark:border-gray-800">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-gray-700 dark:text-gray-200 hover:text-orange-500"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center justify-between pt-2 border-t dark:border-gray-800">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center gap-2 text-sm text-gray-700 dark:text-yellow-400"
            >
              {darkMode ? <><FaSun /> Tryb jasny</> : <><FaMoon /> Tryb ciemny</>}
            </button>
            {user ? (
              <button onClick={onLogout} className="text-sm text-red-500 font-medium">
                Wyloguj ({user.email})
              </button>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-sm text-orange-500 font-bold">
                Zaloguj się
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
