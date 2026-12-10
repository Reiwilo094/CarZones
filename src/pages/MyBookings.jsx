import { useState, useEffect } from 'react';
import { API_URL } from '../hooks/useCars';

export default function MyBookings({ user }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/bookings`)
      .then((res) => res.json())
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center py-20 dark:text-gray-300">Ładowanie rezerwacji...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Moje rezerwacje</h1>
      <p className="text-sm text-gray-500 mb-6">Zalogowano jako: {user.email}</p>

      {bookings.length === 0 ? (
        <p className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow text-gray-500">
          Brak zapisanych rezerwacji. Wybierz auto z katalogu, aby złożyć pierwszą rezerwację!
        </p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow border border-gray-200 dark:border-gray-700 flex flex-wrap justify-between items-center gap-4"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{b.carName}</h3>
                <p className="text-sm text-gray-500">
                  E-mail: {b.userEmail} • Tel: {b.phone} • Czas: {b.days} dni
                </p>
              </div>
              <span className="text-xl font-bold text-orange-500">{b.totalPrice} zł</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
