import { Link } from 'react-router-dom';
import { FaStar, FaBolt } from 'react-icons/fa';
import { useCars } from '../hooks/useCars';
import CarCard from '../components/CarCard';
import heroCar from '../assets/hero.png';

const REVIEWS = [
  { id: 1, name: 'Marek Kowalski', car: 'BMW X5', text: 'Świetna obsługa w Gliwicach, auto czyste i zatankowane.' },
  { id: 2, name: 'Anna Nowak', car: 'Toyota Corolla', text: 'Bardzo dobry kontakt i brak ukrytych opłat. Polecam!' },
  { id: 3, name: 'Piotr Wiśniewski', car: 'Mazda 3', text: 'Szybki odbiór w Katowicach, automat działa idealnie.' },
];

export default function Home() {
  const { cars, loading, error } = useCars();

  return (
    <div>
      {/* Sekcja Hero */}
      <section className="bg-gradient-to-b from-gray-950 to-gray-900 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-orange-400 bg-gray-800 px-3 py-1.5 rounded-full mb-4">
              <FaBolt /> Wypożyczalnia na Śląsku
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Wynajmij wymarzone auto w <span className="text-orange-500">kilka sekund</span>
            </h1>
            <p className="text-gray-400 mb-6">
              Odbierz samochód w Gliwicach, Katowicach, Tarnowskich Górach lub Pyskowicach. Przejrzyste stawki dobowe i pełne ubezpieczenie.
            </p>
            <Link
              to="/cars"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition"
            >
              Zobacz naszą flotę
            </Link>
          </div>

          <div className="flex justify-center">
            <img
              src={heroCar}
              alt="Samochód CarZones"
              onError={(e) => (e.currentTarget.style.display = 'none')}
              className="w-full max-w-lg object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Wyróżnione auta  */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">
          Polecane samochody
        </h2>
        <p className="text-center text-gray-500 mb-8">Najczęściej wybierane modele przez naszych klientów</p>

        {loading && <p className="text-center py-10 dark:text-gray-300">Ładowanie samochodów...</p>}
        {error && <p className="text-center py-10 text-red-500">Błąd: {error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.slice(0, 6).map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      {/* Opinie klientów */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Opinie naszych kierowców
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((rev) => (
            <div key={rev.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow">
              <div className="flex text-orange-400 mb-3">
                {[...Array(5)].map((_, i) => <FaStar key={i} />)}
              </div>
              <p className="text-gray-600 dark:text-gray-300 italic text-sm mb-4">"{rev.text}"</p>
              <p className="font-bold text-gray-900 dark:text-white text-sm">{rev.name}</p>
              <p className="text-xs text-orange-500">Wynajem: {rev.car}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
