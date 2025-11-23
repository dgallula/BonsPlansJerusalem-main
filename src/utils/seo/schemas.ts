export const createRestaurantSchema = (restaurant: any) => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  image: restaurant.image,
  description: restaurant.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: restaurant.address,
    addressLocality: "Jerusalem",
    addressCountry: "IL"
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: restaurant.rating,
    reviewCount: restaurant.totalRatings
  },
  servesCuisine: restaurant.cuisine || restaurant.cuisineType,
  priceRange: restaurant.priceRange,
  telephone: restaurant.phone,
  url: restaurant.website,
  hasMenu: restaurant.menuUrl,
  acceptsReservations: restaurant.acceptsReservations,
  kosherCertification: restaurant.kosherCertification
});

export const createBreadcrumbSchema = (items: Array<{name: string, url: string}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url
  }))
});

export const createLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "BonsPlansJerusalem",
  description: "Guide des meilleurs restaurants et bons plans à Jérusalem",
  url: "https://bonsplansjerusalem.com",
  telephone: "+972 53-847-8654",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jerusalem",
    addressCountry: "IL"
  }
});