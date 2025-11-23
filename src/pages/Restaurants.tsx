import Head from '../components/SEO/Head';
import OpenGraph from '../components/SEO/OpenGraph';
import TwitterCard from '../components/SEO/TwitterCard';
import SchemaOrg from '../components/SEO/SchemaOrg';
import { getMetadata } from '../utils/seo/metadata';
import { createBreadcrumbSchema } from '../utils/seo/schemas';
import RestaurantList from '../components/restaurants/RestaurantList';
import RestaurantFilters from '../components/restaurants/RestaurantFilters';

export default function Restaurants() {
  const metadata = getMetadata('restaurants');
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://bonsplansjerusalem.com' },
    { name: 'Restaurants', url: 'https://bonsplansjerusalem.com/restaurants' }
  ]);

  return (
    <>
      <Head 
        title={metadata.title}
        description={metadata.description}
      />
      <OpenGraph 
        title={metadata.title}
        description={metadata.description}
        type="article"
      />
      <TwitterCard 
        title={metadata.title}
        description={metadata.description}
      />
      <SchemaOrg schema={breadcrumbSchema} />
      
      <main className="pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-8">Restaurants à Jérusalem</h1>
          <RestaurantFilters />
          <RestaurantList />
        </div>
      </main>
    </>
  );
}