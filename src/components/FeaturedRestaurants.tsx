
import { Star, MapPin, Phone, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const restaurants = [
  {
    id: 1,
    nameKey: 'restaurants.featured.denaya.name',
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80",
    categoryKey: 'categories.dairy',
    rating: 4.9,
    locationKey: 'restaurants.featured.denaya.location',
    descriptionKey: 'restaurants.featured.denaya.description',
    phone: '+972 2-567-8901',
    website: 'https://denaya-restaurant.co.il',
    kosher: true
  },
  {
    id: 2,
    nameKey: 'restaurants.featured.sushi.name',
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&q=80",
    categoryKey: 'categories.japanese',
    rating: 4.6,
    locationKey: 'restaurants.featured.sushi.location',
    descriptionKey: 'restaurants.featured.sushi.description',
    phone: '+972 2-625-7890',
    website: 'https://sushibar-jerusalem.co.il',
    kosher: true
  },
  {
    id: 3,
    nameKey: 'restaurants.featured.haiPizza.name',
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80",
    categoryKey: 'categories.italian',
    rating: 4.8,
    locationKey: 'restaurants.featured.haiPizza.location',
    descriptionKey: 'restaurants.featured.haiPizza.description',
    phone: '+972 58-582-6181',
    website: 'https://www.instagram.com/hai_pizza',
    kosher: true
  }
];

export default function FeaturedRestaurants() {
  const { t } = useTranslation();

  return (
    <section className="py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">{t('restaurants.featured.title')}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
              <div className="relative h-40 md:h-48">
                <img
                  src={restaurant.image}
                  alt={t(restaurant.nameKey)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white px-2 py-1 rounded-full text-xs md:text-sm font-medium">
                  {t(restaurant.categoryKey)}
                </div>
                {restaurant.kosher && (
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-2 py-1 rounded-full text-xs md:text-sm font-medium">
                    {t('restaurants.kosher')}
                  </div>
                )}
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-2">
                  {restaurant.website ? (
                    <a 
                      href={restaurant.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-orange-600 transition flex items-center gap-2"
                    >
                      {t(restaurant.nameKey)}
                      <Globe className="w-4 h-4" />
                    </a>
                  ) : (
                    t(restaurant.nameKey)
                  )}
                </h3>
                <p className="text-gray-600 mb-4 text-sm md:text-base">{t(restaurant.descriptionKey)}</p>
                <div className="flex flex-col space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                      <span className="font-medium">{restaurant.rating}</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-xs md:text-sm">{t(restaurant.locationKey)}</span>
                    </div>
                  </div>
                  {restaurant.phone && (
                    <div className="flex items-center text-gray-500 text-sm">
                      <Phone className="w-4 h-4 mr-1" />
                      <span>{restaurant.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}