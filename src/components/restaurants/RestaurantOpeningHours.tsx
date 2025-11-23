import React from 'react';
import { Clock } from 'lucide-react';
import { OpeningHours } from '../../data/restaurants/types';
import { getDayOfWeek } from '../../utils/dateTime';

interface RestaurantOpeningHoursProps {
  hours: OpeningHours;
}

export default function RestaurantOpeningHours({ hours }: RestaurantOpeningHoursProps) {
  const today = getDayOfWeek();
  const todayHours = hours[today as keyof OpeningHours];

  const isOpen = React.useMemo(() => {
    if (!todayHours || todayHours === 'Fermé') {
      return false;
    }

    const [start, end] = todayHours.split('-');
    const [startHour] = start.split(':').map(Number);
    const [endHour] = end.split(':').map(Number);
    const currentHour = new Date().getHours();

    return currentHour >= startHour && currentHour < endHour;
  }, [todayHours]);

  if (!hours || typeof hours !== 'object') {
    return null;
  }

  return (
    <div className="mt-4">
      <div className="flex items-center mb-2">
        <Clock className="w-4 h-4 mr-2 text-gray-500" />
        <span className={`text-sm font-medium ${isOpen ? 'text-green-600' : 'text-red-600'}`}>
          {isOpen ? 'Ouvert' : 'Fermé'}
        </span>
        {todayHours && todayHours !== 'Fermé' && (
          <span className="text-sm text-gray-500 ml-2">
            ({todayHours})
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
        {Object.entries(hours).map(([day, time]) => (
          <div key={day} className="flex justify-between">
            <span className="capitalize">{day}</span>
            <span>{time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}