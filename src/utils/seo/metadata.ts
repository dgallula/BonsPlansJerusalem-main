export const DEFAULT_TITLE = "BonsPlansJerusalem - Guide des Meilleurs Restaurants";
export const DEFAULT_DESCRIPTION = "Découvrez les meilleurs restaurants de Jérusalem, des bons plans et des offres exclusives. Guide complet pour une expérience culinaire unique.";

export const getMetadata = (page: string) => {
  const metadata = {
    home: {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      keywords: "restaurants Jérusalem, bons plans Jérusalem, guide culinaire, restaurants casher, Mahane Yehuda"
    },
    restaurants: {
      title: "Restaurants à Jérusalem - Guide Complet",
      description: "Guide complet des meilleurs restaurants à Jérusalem. Découvrez notre sélection de restaurants casher, traditionnels et gastronomiques.",
      keywords: "restaurants casher Jérusalem, où manger Jérusalem, restaurants Mahane Yehuda, meilleurs restaurants Jérusalem"
    },
    bonsPlans: {
      title: "Bons Plans et Offres Spéciales à Jérusalem",
      description: "Profitez des meilleures offres et réductions dans les restaurants de Jérusalem. Bons plans mis à jour quotidiennement.",
      keywords: "bons plans restaurants Jérusalem, offres spéciales, réductions restaurants, happy hour Jérusalem"
    },
    blog: {
      title: "Blog Culinaire - Actualités Gastronomiques de Jérusalem",
      description: "Découvrez nos articles sur la gastronomie à Jérusalem, les nouvelles adresses, les événements culinaires et plus encore.",
      keywords: "blog culinaire Jérusalem, actualités restaurants, événements gastronomiques, cuisine israélienne"
    }
  };

  return metadata[page as keyof typeof metadata] || metadata.home;
};