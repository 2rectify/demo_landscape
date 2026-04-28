const content = {
  phone:        '0400000000',
  phoneDisplay: '0400 000 000',
  email:        'hello@stirpielandscaping.com.au',
  abn:          '00 000 000 000',
  specialOffer: null,
  hours: {
    weekdays:  'Mon–Fri 7am–5pm',
    saturday:  'Sat 7am–2pm',
    emergency: 'Emergency callouts available',
  },
  formEndpoint: 'https://formspree.io/f/XXXXXXX',

  badges: [
    'Fully licensed & insured',
    'Free quotes',
    'Gold Coast based',
    'All work guaranteed',
    'Same-week bookings',
    'Turf supply & install',
  ],

  services: [
    {
      name:        'Garden Design & Landscaping',
      icon:        'leaf',
      description: 'Complete transformations from concept to handover. Native planting, paving, raised beds, retaining walls.',
    },
    {
      name:        'Turf Supply & Installation',
      icon:        'grass',
      description: 'Premium Sir Walter, Zoysia, Kikuyu. Site prep, levelling, fertilising — lush and level from day one.',
    },
    {
      name:        'Lawn Care & Maintenance',
      icon:        'scissors',
      description: 'Weekly, fortnightly or one-off. Mowing, edging, blowing, weed control. Consistent, tidy results every time.',
    },
    {
      name:        'Paving & Pathways',
      icon:        'path',
      description: 'Concrete, natural stone, pavers. Driveways, entertainment areas, garden paths laid perfectly flat.',
    },
    {
      name:        'Irrigation Systems',
      icon:        'droplet',
      description: 'Automated drip and pop-up irrigation designed around your garden. Save water, keep everything green.',
    },
    {
      name:        'Tree & Hedge Trimming',
      icon:        'tree',
      description: 'Expert shaping of hedges, ornamentals, and feature trees. Clean cuts, proper clean-up, no damage.',
    },
  ],

  testimonials: [
    {
      name:   'Rachel T.',
      suburb: 'Burleigh Heads',
      text:   'Completely transformed our backyard — turf, garden beds, pavers. Couldn\'t believe the before and after. Highly recommend.',
      stars:  5,
    },
    {
      name:   'Marcus L.',
      suburb: 'Robina',
      text:   'Showed up on time, finished ahead of schedule and the lawn looks perfect. Finally found a landscaper we can trust.',
      stars:  5,
    },
    {
      name:   'Jo & Pete',
      suburb: 'Palm Beach',
      text:   'Did our entire front yard — plants, mulch, edging, irrigation. Six months later still looks immaculate.',
      stars:  5,
    },
  ],

  stats: [
    { value: 350, suffix: '+', label: 'Projects completed' },
    { value: 12,  suffix: '+', label: 'Years on the Gold Coast' },
    { value: 5,   suffix: '★', label: 'Google rating' },
    { value: 100, suffix: '%', label: 'Satisfaction guaranteed' },
  ],

  whyUs: [
    {
      num:   '01',
      title: 'We show up and deliver',
      body:  'No ghosting, no delays. You get a confirmed booking, a crew that arrives on time, and a result that matches the quote.',
    },
    {
      num:   '02',
      title: 'Transparent pricing',
      body:  'You\'ll know the full cost upfront. We don\'t add surprises to the invoice once the job is done.',
    },
    {
      num:   '03',
      title: 'Born and bred Gold Coast',
      body:  'We know Gold Coast soil, climate, and plant varieties. That local knowledge means better results year-round.',
    },
    {
      num:   '04',
      title: 'Guaranteed workmanship',
      body:  'All our work is backed by a satisfaction guarantee. If something\'s not right, we come back and fix it — no arguments.',
    },
  ],

  faq: [
    { q: 'Do you supply turf or do I have to organise it?', a: 'We supply and install everything. Just tell us the area and preferred variety and we handle the rest.' },
    { q: 'How long does a full backyard transformation take?', a: 'Typical residential projects take 1–4 days depending on scope. We\'ll give you a clear timeline with your quote.' },
    { q: 'Do you offer regular maintenance contracts?', a: 'Yes — weekly, fortnightly or monthly lawn care packages available. Ask us for a maintenance quote.' },
    { q: 'Are you insured?', a: 'Fully insured with public liability and workers\' compensation. Happy to provide certificates on request.' },
  ],
}

export default content
