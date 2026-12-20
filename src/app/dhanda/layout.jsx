export const metadata = {
  title: 'Dhanda Ghat ✨ Student Businesses & Startups | Afterclass',
  description:
    'Discover student-run businesses, bakeries, coffee carts, handmade crochet, nail studios, eateries, and campus startups at Amity University Kolkata.',
  keywords: [
    'Afterclass Dhanda',
    'Dhanda Ghat',
    'Amity Kolkata student startups',
    'student businesses Amity Kolkata',
    'campus entrepreneurs Kolkata',
    'Amity University Kolkata',
  ],
  openGraph: {
    title: 'Dhanda Ghat ✨ Student Businesses & Startups | Afterclass',
    description:
      'Discover student-run businesses, bakeries, coffee carts, handmade crochet, nail studios, eateries, and campus startups at Amity University Kolkata.',
    images: [{ url: '/images/og-afterclass.jpg', width: 1200, height: 630, alt: 'Afterclass' }],
    type: 'website',
  },
};

export default function DhandaLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Dhanda Ghat ✨ Student Businesses & Startups | Afterclass',
    description:
      'Explore student-run ventures, home bakeries, coffee carts, handmade crafts, beauty studios, restaurants, and campus startups at Amity University Kolkata.',
    areaServed: [
      { '@type': 'City', name: 'Kolkata' },
      { '@type': 'Place', name: 'Amity University Kolkata, New Town' },
    ],
    about: [
      { '@type': 'Thing', name: 'Student Startups at Amity University Kolkata' },
      { '@type': 'Thing', name: 'Campus Small Businesses & Creators' },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
