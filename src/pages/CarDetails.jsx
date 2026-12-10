import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCars, API_URL } from '../hooks/useCars';

export default function CarDetails({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars, loading } = useCars();

  const [days, setDays] = useState(1);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const car = cars.find((c) => String(c.id) === String(id));

  if (loading) {
    return <p className="text-center py-20 dark:text-gray-300">Ładowanie szczegółów...</p>;
  }
  if (!car) {
    return <p className="text-center py-20 text-red-500">Nie znaleziono samochodu.</p>;
  }

  const totalPrice = days * car.pricePerDay;

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');

    if (days < 1 || days > 30) {
      setError('Liczba dni musi wynosić od 1 do 30.');
      return;
    }
    if (!/^\d{9}$/.test(phone.replace(/\s+/g, ''))) {
      setError('Wpisz poprawny 9-cyfrowy numer telefonu.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          carName: `${car.brand} ${car.model} (${car.year})`,
          userEmail: user ? user.email : 'klient@carzones.pl',
          phone,
          days: Number(days),
          totalPrice,
        }),
      });

      if (!response.ok) throw new Error('Nie udało się zapisać rezerwacji.');
      navigate('/bookings');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <img
          src={car.image}
          alt={car.model}
          className="w-full h-72 object-cover rounded-2xl shadow-lg"
        />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-4">
          {car.brand} {car.model} ({car.year})
        </h1>
        <p className="text-orange-500 font-semibold mt-1">Odbiór: {car.city}</p>
        <div className="mt-4 space-y-1.5 text-gray-600 dark:text-gray-300 text-sm">
          <p>
            Nadwozie: <strong>{car.category}</strong>
          </p>
          <p>
            Paliwo: <strong>{car.fuel}</strong>
          </p>
          <p>
            Skrzynia biegów: <strong>{car.transmission}</strong>
          </p>
          <p>
            Moc silnika: <strong>{car.horsepower} KM</strong>
          </p>
          <p>
            Aktualny przebieg: <strong>{Number(car.mileage).toLocaleString('pl-PL')} km</strong>
          </p>
          <p>
            Liczba miejsc: <strong>{car.seats}</strong>
          </p>
        </div>
      </div>

      <form
        onSubmit={handleBooking}
        className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 space-y-4"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Zarezerwuj ten pojazd</h2>

        {error && <p className="text-red-600 bg-red-100 p-3 rounded-lg text-sm">{error}</p>}

        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-200">
            Liczba dni wynajmu:
          </label>
          <input
            type="number"
            min="1"
            max="30"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            className="w-full border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-200">
            Telefon kontaktowy (9 cyfr):
          </label>
          <input
            type="tel"
            placeholder="np. 500600700"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>

        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-xl flex justify-between items-center font-bold text-lg dark:text-white">
          <span>Do zapłaty:</span>
          <span className="text-orange-500">{totalPrice} zł</span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition cursor-pointer disabled:opacity-50"
        >
          {submitting ? 'Wysyłanie...' : 'Potwierdź rezerwację'}
        </button>
      </form>
    </div>
  );
}
