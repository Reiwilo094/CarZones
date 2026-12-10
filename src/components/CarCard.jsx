import { Link } from 'react-router-dom';
import {
  FaGasPump,
  FaCog,
  FaUsers,
  FaMapMarkerAlt,
  FaArrowRight,
  FaTachometerAlt,
  FaRoad,
} from 'react-icons/fa';

export default function CarCard({ car }) {
  return (
    <div className="bg-white dark:bg-gray-800/80 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative h-48 bg-gray-900 overflow-hidden">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover"
        />
        <span className="absolute bottom-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
          {car.pricePerDay} zł / dzień
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400 mb-1">
            <span className="flex items-center gap-1 text-orange-500 font-semibold">
              <FaMapMarkerAlt /> {car.city}
            </span>
            <span>
              {car.category} • {car.year}
            </span>
          </div>

          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {car.brand} {car.model}
          </h3>

          <div className="grid grid-cols-3 gap-2 text-xs text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-900/60 p-3 rounded-xl">
            <div className="flex flex-col items-center gap-1">
              <FaGasPump className="text-orange-500" />
              <span>{car.fuel}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <FaCog className="text-orange-500" />
              <span>{car.transmission}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <FaUsers className="text-orange-500" />
              <span>{car.seats} os.</span>
            </div>
            <div className="flex flex-col items-center gap-1 pt-1">
              <FaTachometerAlt className="text-orange-500" />
              <span>{car.horsepower} KM</span>
            </div>
            <div className="flex flex-col items-center gap-1 pt-1 col-span-2">
              <FaRoad className="text-orange-500" />
              <span>{Number(car.mileage).toLocaleString('pl-PL')} km</span>
            </div>
          </div>
        </div>

        <Link
          to={`/cars/${car.id}`}
          className="mt-5 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-2.5 rounded-xl transition"
        >
          <span>Rezerwuj teraz</span>
          <FaArrowRight className="text-xs" />
        </Link>
      </div>
    </div>
  );
}
