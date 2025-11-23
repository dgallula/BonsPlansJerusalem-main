export const generateRestaurantSchema = (restaurant: any) => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  image: restaurant.image,
  description: restaurant.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jerusalem",
    addressCountry: "IL"
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: restaurant.rating,
    reviewCount: restaurant.totalRatings
  },
  servesCuisine: restaurant.cuisine,
  priceRange: restaurant.priceRange
});

export const generateBreadcrumbSchema = (items: Array<{name: string, url: string}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url
  }))
});