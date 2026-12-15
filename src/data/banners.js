export const bannersData = [
  {
    id: 'hero-1',
    slot: 'hero',
    eyebrow: 'AUTUMN / WINTER 2026 COLLECTION',
    title: 'Quiet Luxury, Crafted for Slow Living',
    subtitle: 'Architectural Scandinavian furniture hand-finished in solid European oak, Belgian linen, and honed travertine.',
    ctaText: 'Explore Collection',
    ctaLink: '/shop',
    secondaryCtaText: 'Custom Atelier',
    secondaryCtaLink: '/custom-furniture',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85',
    active: true,
  },
  {
    id: 'promo-flash',
    slot: 'promo-primary',
    eyebrow: 'LIMITED ARCHIVE EVENT',
    title: 'Up to 25% Off Signature Living Sets',
    subtitle: 'Curated sofa, coffee table, and lighting ensembles with complimentary fabric swatches.',
    ctaText: 'Shop Living Sale',
    ctaLink: '/shop?discount=true',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80',
    active: true,
  },
  {
    id: 'promo-custom',
    slot: 'promo-secondary',
    eyebrow: 'BESPOKE ATELIER',
    title: 'Made-to-Order Dining & Upholstery',
    subtitle: 'Tailor dimensions, wood stains, and Kvadrat fabrics to fit your exact architectural floor plan.',
    ctaText: 'Request Custom Piece',
    ctaLink: '/custom-furniture',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=80',
    active: true,
  },
];

export const collectionsData = [
  {
    id: 'nordic-warmth',
    name: 'Nordic Warmth',
    subtitle: 'Oiled white oak & oatmeal bouclé',
    count: '18 Pieces',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    link: '/shop?material=Solid%20Oak',
  },
  {
    id: 'sculptural-stone',
    name: 'Sculptural Stone',
    subtitle: 'Honed travertine & smoked walnut',
    count: '12 Pieces',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80',
    link: '/shop?material=Travertine',
  },
  {
    id: 'kyoto-serenity',
    name: 'Kyoto Serenity',
    subtitle: 'Low-profile Japandi joinery',
    count: '14 Pieces',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80',
    link: '/shop?brand=Kobe%20Craft',
  },
];

export const inspirationGalleryData = [
  {
    id: 'insp-1',
    title: 'Copenhagen Penthouse Living',
    room: 'Living Room',
    designer: 'Maren Lindqvist',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
    productIds: ['prod-1', 'prod-7', 'prod-21'],
  },
  {
    id: 'insp-2',
    title: 'Sunlit Travertine Dining',
    room: 'Dining Room',
    designer: 'Henrik Solberg',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
    productIds: ['prod-5', 'prod-6', 'prod-22'],
  },
  {
    id: 'insp-3',
    title: 'Calm Linen Master Suite',
    room: 'Bedroom',
    designer: 'Sora Takahashi',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80',
    productIds: ['prod-3', 'prod-11', 'prod-24'],
  },
  {
    id: 'insp-4',
    title: 'Architectural Studio Workspace',
    room: 'Home Office',
    designer: 'Clara Nyman',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80',
    productIds: ['prod-15', 'prod-16', 'prod-17'],
  },
];

export const testimonialsData = [
  {
    id: 'test-1',
    name: 'Elena Rostova',
    role: 'Interior Architect, Zurich',
    quote: 'The craftsmanship on the Aarhus Modular Sectional rivals bespoke ateliers twice its price. Every seam and oak leg arrived immaculately finished.',
    rating: 5,
    product: 'Aarhus Modular Bouclé Sectional',
  },
  {
    id: 'test-2',
    name: 'Tariq Mahmud',
    role: 'Homeowner, Dhaka',
    quote: 'Customizing the dining table length and walnut stain online was effortless. White-glove delivery assembled everything in twenty minutes.',
    rating: 5,
    product: 'Fjor Solid Walnut Dining Table',
  },
  {
    id: 'test-3',
    name: 'Sophie Laurent',
    role: 'Creative Director, Paris',
    quote: 'Nordhavn brings genuine Scandinavian serenity without feeling sterile. The linen upholstery and warm oak tones transformed our apartment.',
    rating: 5,
    product: 'Vesterbro Linen Platform Bed',
  },
];

export const bundlesData = [
  {
    id: 'bundle-living',
    name: 'The Copenhagen Living Suite',
    subtitle: 'Modular Bouclé Sofa + Travertine Coffee Table + Opal Arc Lamp',
    productIds: ['prod-1', 'prod-7', 'prod-21'],
    discountPercent: 15,
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'bundle-dining',
    name: 'The Nordic Gathering Dining Set',
    subtitle: 'Solid Walnut Dining Table + Wishbone Dining Chair (Set of 4)',
    productIds: ['prod-5', 'prod-6', 'prod-22'],
    discountPercent: 12,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'bundle-bedroom',
    name: 'The Sanctuary Bedroom Ensemble',
    subtitle: 'Linen Platform Bed + Organic Hybrid Mattress + Fluted Oak Side Table',
    productIds: ['prod-3', 'prod-24', 'prod-9'],
    discountPercent: 14,
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80',
  },
];

