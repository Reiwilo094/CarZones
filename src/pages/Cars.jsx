import { useState, useMemo } from 'react';
import { useCars } from '../hooks/useCars';
import CarCard from '../components/CarCard';

export default function Cars() {
  const { cars, loading, error } = useCars();
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('Wszystkie');
  const [category, setCategory] = useState('Wszystkie');
  const [sortOrder, setSortOrder] = useState('asc');

  const filteredCars = useMemo(() => {
    return cars
      .filter((car) => {
        const matchesName = `${car.brand} ${car.model}`.toLowerCase().includes(search.toLowerCase());
        const matchesCity = city === 'Wszystkie' || car.city === city;
        const matchesCat = category === 'Wszystkie' || car.category === category;
        return matchesName && matchesCity && matchesCat;
      })
      .sort((a, b) =>
        sortOrder === 'asc' ? a.pricePerDay - b.pricePerDay : b.pricePerDay - a.pricePerDay
      );
  }, [cars, search, city, category, sortOrder]);

  if (loading) return <p className="text-center py-20 text-lg dark:text-gray-300">Pobieranie floty z API...</p>;
  if (error) return <p className="text-center py-20 text-red-500">Błąd: {error}</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Dostępne samochody ({filteredCars.length})
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow border border-gray-200 dark:border-gray-700">
        <input
          type="text"
          placeholder="Szukaj marki lub modelu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
        >
          <option value="Wszystkie">Wszystkie miasta</option>
          <option value="Gliwice">Gliwice</option>
          <option value="Katowice">Katowice</option>
          <option value="Tarnowskie Góry">Tarnowskie Góry</option>
          <option value="Pyskowice">Pyskowice</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
        >
          <option value="Wszystkie">Wszystkie nadwozia</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="Hatchback">Hatchback</option>
          <option value="Sportowy">Sportowy</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
        >
          <option value="asc">Cena: od najniższej</option>
          <option value="desc">Cena: od najwyższej</option>
        </select>
      </div>

      {filteredCars.length === 0 ? (
        <p className="text-center text-gray-500 py-12">Brak aut spełniających podane kryteria.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
