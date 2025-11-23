import { Helmet } from 'react-helmet-async';

interface TwitterCardProps {
  title: string;
  description: string;
  image?: string;
  handle?: string;
}

export default function TwitterCard({
  title,
  description,
  image = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80',
  handle = '@bonsplansjerusalem'
}: TwitterCardProps) {
  return (
    <Helmet>
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={handle} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}