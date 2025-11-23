
import { restaurants } from '../../data/restaurants';
import RestaurantCard from './RestaurantCard';
import RestaurantFeatures from './RestaurantFeatures';
import RestaurantOpeningHours from './RestaurantOpeningHours';

export default function RestaurantList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {restaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
        >
          {restaurant.features && restaurant.features.length > 0 && (
            <RestaurantFeatures features={restaurant.features} />
          )}
          {restaurant.openingHours && Object.keys(restaurant.openingHours).length > 0 && (
            <RestaurantOpeningHours hours={restaurant.openingHours} />
          )}
        </RestaurantCard>
      ))}
    </div>
  );
}