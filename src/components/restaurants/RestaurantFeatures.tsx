

interface RestaurantFeaturesProps {
  features: string[];
}

export default function RestaurantFeatures({ features }: RestaurantFeaturesProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {features.map((feature, index) => (
        <span 
          key={index}
          className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
        >
          {feature}
        </span>
      ))}
    </div>
  );
}