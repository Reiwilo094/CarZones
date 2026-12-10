import { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setMessage('');
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">Kontakt z nami</h1>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow border border-gray-200 dark:border-gray-700 space-y-4">
        {sent && (
          <p className="bg-green-100 text-green-700 p-3 rounded-xl text-sm font-medium">
            Dziękujemy! Wiadomość została wysłana do zespołu CarZones.
          </p>
        )}
        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-200">Imię i nazwisko:</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-200">Treść wiadomości:</label>
          <textarea
            rows="4"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border p-2.5 rounded-xl dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>
        <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-xl cursor-pointer">
          Wyślij wiadomość
        </button>
      </form>
    </div>
  );
}
