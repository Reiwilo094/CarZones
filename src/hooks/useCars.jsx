import { useState, useEffect } from 'react';
import HC1 from '../assets/HC1.png';
import HC2 from '../assets/HC2.png';
import HC3 from '../assets/HC3.png';
import HC4 from '../assets/HC4.png';
import HC5 from '../assets/HC5.png';
import HC6 from '../assets/HC6.png';

export const API_URL = 'https://6b1b1d7711ecea21e8b6e1e5.mockapi.io';

const carImages = [HC1, HC2, HC3, HC4, HC5, HC6];

export function useCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/cars`)
      .then((res) => {
        if (!res.ok) throw new Error('Nie udało się pobrać listy aut z serwera.');
        return res.json();
      })
      .then((data) => {
        const carsWithImages = data.map((car, index) => ({
          ...car,
          image: carImages[index % carImages.length],
        }));
        setCars(carsWithImages);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { cars, loading, error };
}
