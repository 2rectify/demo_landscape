// config/site.config.js
const site = {
  businessName:   'Stirpie Landscaping',
  trade:          'landscaper',
  tradePlural:    'landscapers',
  tagline:        'Transforming outdoor spaces across the Gold Coast',
  location:       'Gold Coast, QLD',
  region:         'Gold Coast',
  state:          'QLD',
  country:        'AU',
  domain:         'https://stirpielandscaping.com.au',

  seo: {
    titleTemplate:       '{trade} {suburb} | {businessName}',
    descriptionTemplate: 'Looking for a professional {trade} in {suburb}? {businessName} covers all of {suburb} and surrounds. Lawn care, garden design, turf, paving — fully insured.',
    schemaType:          'LandscapeService',
    ogImage:             '/images/hero.webp',
    languages:           ['English'],
  },
}

export default site
