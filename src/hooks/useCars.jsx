import { useState, useEffect } from 'react';

import bmwX5 from '../assets/bmw.png';
import toyotaCorolla from '../assets/toyota.png';
import jeepWrangler from '../assets/jeep.png';
import fordMondeo from '../assets/mondeo.png';
import audiA4 from '../assets/audi.png';
import hyundaiTucson from '../assets/tucson.png';
import vwGolf from '../assets/golf.png';
import mercedesC from '../assets/merc.png';
import fordMustang from '../assets/mustang.png';
import skodaFabia from '../assets/fabia.png';
import kiaSportage from '../assets/kia.png';
import porsche911 from '../assets/porshe.png';
import seatCordoba from '../assets/seat.png';
import mazda3 from '../assets/mazda.png';
import citroenC3 from '../assets/niszczyciel.png';

export const API_URL = 'https://6b1b1d7711ecea21e8b6e1e5.mockapi.io';

const carImagesById = {
  '1': bmwX5,
  '2': toyotaCorolla,
  '3': jeepWrangler,
  '4': fordMondeo,
  '5': audiA4,
  '6': hyundaiTucson,
  '7': vwGolf,
  '8': mercedesC,
  '9': fordMustang,
  '10': skodaFabia,
  '11': kiaSportage,
  '12': porsche911,
  '13': seatCordoba,
  '14': mazda3,
  '15': citroenC3,
};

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
        const carsWithImages = data.map((car) => ({
          ...car,
          image: carImagesById[String(car.id)] || bmwX5,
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