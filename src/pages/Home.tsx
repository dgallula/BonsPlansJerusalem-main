
import Head from '../components/SEO/Head';
import OpenGraph from '../components/SEO/OpenGraph';
import TwitterCard from '../components/SEO/TwitterCard';
import SchemaOrg from '../components/SEO/SchemaOrg';
import { getMetadata } from '../utils/seo/metadata';
import { createLocalBusinessSchema } from '../utils/seo/schemas';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedRestaurants from '../components/FeaturedRestaurants';
import Newsletter from '../components/Newsletter';

export default function Home() {
  const metadata = getMetadata('home');
  const schema = createLocalBusinessSchema();

  return (
    <>
      <Head 
        title={metadata.title}
        description={metadata.description}
      />
      <OpenGraph 
        title={metadata.title}
        description={metadata.description}
      />
      <TwitterCard 
        title={metadata.title}
        description={metadata.description}
      />
      <SchemaOrg schema={schema} />
      
      <main>
        <Hero />
        <Categories />
        <FeaturedRestaurants />
        <Newsletter />
      </main>
    </>
  );
}