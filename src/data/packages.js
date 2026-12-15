const entries = [
  [
    'tirupati-dharmasthala-mookambika',
    'Tirupati – Dharmasthala – Mookambika',
    'Pilgrimage',
    'A spiritually enriching journey across sacred South Indian destinations, designed for travellers seeking a comfortable pilgrimage experience.',
    'tirupati',
    ['Tirupati', 'Dharmasthala', 'Mookambika'],
  ],
  [
    'sabarimala-temple-tour',
    'Sabarimala – Arupadai Veedu – Melmaruvathur Temple Tour',
    'Pilgrimage',
    'Explore revered South Indian pilgrimage destinations through a customized spiritual travel experience.',
    'sabarimala',
    ['Sabarimala', 'Arupadai Veedu', 'Melmaruvathur'],
  ],
  [
    'alleppey-houseboat',
    'Alleppey Houseboat',
    'Backwaters and Leisure',
    'Experience the enchanting backwaters of Alleppey aboard a traditional Kerala houseboat.',
    'alleppey',
    ['Kerala backwaters', 'Houseboat experience', 'Lakeside scenery'],
  ],
  [
    'munnar',
    'Munnar',
    'Hill Station',
    'Discover breathtaking hills, lush tea plantations and scenic landscapes in the Western Ghats of Kerala.',
    'munnar',
    ['Tea plantations', 'Western Ghats', 'Mountain scenery'],
  ],
  [
    'kodaikanal',
    'Kodaikanal',
    'Hill Station',
    'Explore a serene hill station surrounded by misty mountains, forests and beautiful natural landscapes.',
    'kodaikanal',
    ['Misty hills', 'Forest landscapes', 'Lake scenery'],
  ],
  [
    'ooty-queen-of-the-nilgiris',
    'Ooty – Queen of the Nilgiris',
    'Hill Station',
    'Experience misty mountains, lush tea gardens, cool weather and peaceful valleys.',
    'ooty',
    ['Nilgiri hills', 'Tea gardens', 'Peaceful valleys'],
  ],
];

export const packages = entries.map(
  ([slug, title, category, description, image, destinations], index) => ({
    id: index + 1,
    slug,
    title,
    category,
    description,
    shortDescription: description,
    detailedDescription:
      description +
      ' Travel dates, duration and arrangements can be tailored to your preferences.',
    image: '/images/' + image + '.webp',
    destinations:
      category === 'Pilgrimage'
        ? destinations
        : [
            title === 'Ooty – Queen of the Nilgiris'
              ? 'Ooty'
              : title === 'Alleppey Houseboat'
                ? 'Alleppey'
                : title,
          ],
    highlights: destinations,
    itinerary:
      'Customizable. Route, duration and stops are subject to confirmation.',
    pricingStatus: 'Request a Quote',
    enquiry: 'Share your preferred dates and travel group in the trip planner.',
  }),
);
