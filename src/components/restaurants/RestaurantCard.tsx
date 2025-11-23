import React from 'react';
import { Star, MapPin, Phone, Globe } from 'lucide-react';
import { Restaurant } from '../../types/restaurant';

interface RestaurantCardProps {
  restaurant: Restaurant;
  children?: React.ReactNode;
}

export default function RestaurantCard({ restaurant, children }: RestaurantCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
      <div className="relative h-48">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-white px-2 py-1 rounded-full text-xs font-medium">
          {restaurant.category}
        </div>
        {restaurant.kosher && (
          <div className="absolute top-4 right-4 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
            {restaurant.certification || 'Casher'}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">
          {restaurant.website ? (
            <a 
              href={restaurant.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition flex items-center gap-2"
            >
              {restaurant.name}
              <Globe className="w-4 h-4" />
            </a>
          ) : (
            restaurant.name
          )}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{restaurant.description}</p>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-1">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="font-medium">{restaurant.rating.toFixed(1)}</span>
            <span className="text-gray-500">({restaurant.totalRatings})</span>
          </div>
          <div className="flex items-center text-gray-500">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{restaurant.location}</span>
          </div>
        </div>
        {restaurant.phone && (
          <div className="mt-4 flex items-center text-gray-500 text-sm">
            <Phone className="w-4 h-4 mr-1" />
            <span>{restaurant.phone}</span>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}