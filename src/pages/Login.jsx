import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Podaj poprawny adres e-mail.');
      return;
    }
    if (password.length < 4) {
      setError('Hasło musi mieć minimum 4 znaki.');
      return;
    }
    onLogin({ email });
    navigate('/bookings');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 space-y-4">
        <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">Logowanie</h1>

        {error && <p className="text-red-600 bg-red-100 p-2.5 rounded-lg text-sm">{error}</p>}

        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-200">E-mail:</label>
          <input
            type="email"
            placeholder="jan@kowalski.pl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-200">Hasło:</label>
          <input
            type="password"
            placeholder="Minimum 4 znaki"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl cursor-pointer"
        >
          Zaloguj się
        </button>
      </form>
    </div>
  );
}
