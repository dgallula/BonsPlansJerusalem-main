import { Helmet } from 'react-helmet-async';

interface HeadProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  noindex?: boolean;
}

export default function Head({ 
  title, 
  description, 
  canonicalUrl = 'https://bonsplansjerusalem.com',
  noindex = false 
}: HeadProps) {
  return (
    <Helmet>
      <title>{title} | BonsPlansJerusalem</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
    </Helmet>
  );
}