import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-gray-800 mt-16 py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">
            Car<span className="text-orange-500">Zones</span>
          </h3>
          <p className="text-sm">
            Nowoczesna wypożyczalnia samochodów na Śląsku. Przejrzyste zasady, szybka rezerwacja online.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Szybkie linki</h4>
          <ul className="space-y-1 text-sm">
            <li><Link to="/" className="hover:text-orange-500">Strona główna</Link></li>
            <li><Link to="/cars" className="hover:text-orange-500">Katalog samochodów</Link></li>
            <li><Link to="/bookings" className="hover:text-orange-500">Moje rezerwacje</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500">Kontakt</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Kontakt</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-orange-500" /> ul. Zwycięstwa 12, Gliwice</li>
            <li className="flex items-center gap-2"><FaPhone className="text-orange-500" /> +48 500 600 700</li>
            <li className="flex items-center gap-2"><FaEnvelope className="text-orange-500" /> kontakt@carzones.pl</li>
          </ul>
        </div>
      </div>
      <p className="text-center text-xs text-gray-600 mt-8">
        © {new Date().getFullYear()} CarZones – Projekt szkolny React
      </p>
    </footer>
  );
}
