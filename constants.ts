import { ServiceItem, RemedyItem, Testimonial } from './types';

export const CONTACT_INFO = {
  phone: "639-997-6442",
  email: "monali@featherstouch.ca",
  address: "Regina, SK",
  tagline: "Soft as Feather, Bold as You."
};

export const SERVICES: ServiceItem[] = [
  // --- Skin / Facials ---
  {
    id: 's1',
    category: 'Skin',
    title: 'Hydrating Rose Facial',
    description: 'A deep hydration therapy designed to plump and revitalize tired skin.',
    benefits: ['Restores moisture balance', 'Reduces fine lines', 'Promotes radiant glow'],
    traditionalIngredient: 'Rose Water & Sandalwood',
    price: '$115'
  },
  {
    id: 's2',
    category: 'Skin',
    title: 'Ayurvedic Glow Peel',
    description: 'Gentle exfoliation using natural fruit acids and enzymatic boosters.',
    benefits: ['Brightens complexion', 'Even skin tone', 'Smoother texture'],
    traditionalIngredient: 'Saffron & Turmeric',
    price: '$130'
  },
  {
    id: 's3',
    category: 'Skin',
    title: 'European Facial',
    description: 'A classic facial that includes cleansing, exfoliation, extraction, and massage to address specific skin concerns.',
    benefits: ['Customized for your skin type', 'Deep cleansing', 'Relaxing massage'],
    price: '$115'
  },
  {
    id: 's4',
    category: 'Skin',
    title: 'Microdermabrasion Facial',
    description: 'Exfoliating treatment that gently sands the top layer of skin to remove dead cells and smooth fine lines.',
    benefits: ['Improves texture', 'Reduces fine lines', 'Deep exfoliation'],
    price: '$120'
  },
  {
    id: 's5',
    category: 'Skin',
    title: 'Deep Pore (Acne) Facial',
    description: 'Invigorating and detoxifying treatment involving steam and extractions to clear congestion.',
    benefits: ['Clears breakouts', 'Reduces pore size', 'Detoxifying'],
    price: '$110'
  },
  {
    id: 's6',
    category: 'Skin',
    title: 'Anti-Aging Facial',
    description: 'Specialized treatment using serums and creams to promote cell regeneration and improve elasticity.',
    benefits: ['Firms skin', 'Boosts collagen', 'Youthful appearance'],
    price: '$130'
  },

  // --- Brows & Lashes ---
  {
    id: 'bl1',
    category: 'Brows & Lashes',
    title: 'Microblading',
    description: 'Semi-permanent tattooing to create fuller, darker brows that can last for years.',
    benefits: ['Natural looking hair strokes', 'Long lasting', 'Waterproof'],
    price: '$350 - $450'
  },
  {
    id: 'bl2',
    category: 'Brows & Lashes',
    title: 'Eyelash Extensions (Full Set)',
    description: 'Meticulously applied extensions for a gorgeous, dramatic look. Available in Classic, Hybrid, and Volume.',
    price: '$160 - $280'
  },
  {
    id: 'bl3',
    category: 'Brows & Lashes',
    title: 'Lash Lift & Tint',
    description: 'Semi-permanent curl and lift for your natural lashes, making them appear longer and more defined.',
    price: '$80 - $90'
  },
  {
    id: 'bl4',
    category: 'Brows & Lashes',
    title: 'Brow Lamination',
    description: 'Treatment to lift and set brow hairs into a new shape for a fuller, defined look.',
    price: '$95'
  },
  {
    id: 'bl5',
    category: 'Brows & Lashes',
    title: 'Brow Sculpting & Shaping',
    description: 'Detailed alignment and rebalancing to create definition and symmetry.',
    price: '$35'
  },

  // --- Waxing ---
  {
    id: 'w1',
    category: 'Waxing',
    title: 'Face Waxing',
    description: 'Gentle hair removal for areas including chin, lip, nose, and full face.',
    benefits: ['Smooth skin', 'Precise shaping', 'Long lasting results'],
    price: '$15 - $75'
  },
  {
    id: 'w2',
    category: 'Waxing',
    title: 'Full Body Waxing',
    description: 'Comprehensive waxing services for arms, underarms, legs, and back.',
    benefits: ['Silky smooth skin', 'Slower hair regrowth', 'Exfoliating'],
    price: '$30 - $65+'
  },
  {
    id: 'w3',
    category: 'Waxing',
    title: 'Bikini & Brazilian',
    description: 'Professional hair removal for the bikini area to leave you feeling smooth and confident.',
    price: '$65+'
  },

  // --- Hair ---
  {
    id: 'h1',
    category: 'Hair',
    title: 'Scalp Detox Treatment',
    description: 'Purify the scalp and stimulate follicles for healthier growth using Neem & Amla oils.',
    benefits: ['Removes buildup', 'Stimulates circulation', 'Strengthens roots'],
    traditionalIngredient: 'Neem & Amla Oil',
    price: '$85'
  },
  {
    id: 'h2',
    category: 'Hair',
    title: 'Haircut & Styling',
    description: 'Precision haircuts for women, men, and children by trained stylists.',
    price: 'Call for Pricing'
  },
  {
    id: 'h3',
    category: 'Hair',
    title: 'Coloring & Highlights',
    description: 'Beautiful balayage, ombre, or full color perfectly blended to match your style.',
    price: 'Call for Pricing'
  },

  // --- Laser ---
  {
    id: 'l1',
    category: 'Laser',
    title: 'Precision Hair Reduction',
    description: 'State-of-the-art laser technology for permanent hair reduction.',
    benefits: ['Long-lasting results', 'Pain-free technology', 'Safe for all skin types'],
    price: 'Consultation Required'
  },
  {
    id: 'l2',
    category: 'Laser',
    title: 'Laser Skin Rejuvenation',
    description: 'Target pigmentation and age spots with non-invasive laser therapy.',
    benefits: ['Corrects sun damage', 'Boosts collagen', 'Firming effect'],
    price: 'Consultation Required'
  },

  // --- Makeup ---
  {
    id: 'm1',
    category: 'Makeup',
    title: 'Bridal & Wedding Makeup',
    description: 'Personalized consultation and application to make you look your best on your big day.',
    price: 'Call for Pricing'
  },
  {
    id: 'm2',
    category: 'Makeup',
    title: 'Formal Styling & Updos',
    description: 'Elegant hairstyles for proms, parties, and special occasions.',
    price: '$85 - $150'
  },
  {
    id: 'm3',
    category: 'Makeup',
    title: 'Full Body Spray Tan',
    description: 'Achieve a sun-kissed glow all over with our expert spray tan service.',
    price: '$65'
  }
];

export const REMEDIES: RemedyItem[] = [
  {
    id: 'r1',
    name: 'Turmeric',
    sanskritName: 'Haldi',
    description: 'The golden spice of life, known for its powerful anti-inflammatory and brightening properties.',
    benefits: ['Reduces inflammation', 'Natural antiseptic', 'Brightens skin tone'],
    imageUrl: 'https://picsum.photos/400/300?random=10'
  },
  {
    id: 'r2',
    name: 'Indian Gooseberry',
    sanskritName: 'Amla',
    description: 'A powerhouse of Vitamin C, essential for collagen production and hair strength.',
    benefits: ['High antioxidant content', 'Strengthens hair roots', 'Prevents premature graying'],
    imageUrl: 'https://picsum.photos/400/300?random=11'
  },
  {
    id: 'r3',
    name: 'Neem',
    sanskritName: 'Nimba',
    description: 'Nature’s purifier, used for centuries to detoxify the skin and scalp.',
    benefits: ['Antibacterial', 'Treats acne', 'Soothes scalp irritation'],
    imageUrl: 'https://picsum.photos/400/300?random=12'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: "Sarah M.",
    service: "Hydrating Rose Facial",
    quote: "My skin has never felt this soft! The combination of the facial and the rose water mist was divine. Monali has magic hands.",
    rating: 5
  },
  {
    id: 't2',
    clientName: "Priya K.",
    service: "Laser Hair Reduction",
    quote: "I was nervous about laser treatment, but Monali made me feel so comfortable. It was quick, painless, and the results are amazing.",
    rating: 5
  },
  {
    id: 't3',
    clientName: "Emily R.",
    service: "Scalp Detox Treatment",
    quote: "I struggled with dry scalp for years. The Neem treatment worked wonders after just one session. I feel so much more confident.",
    rating: 5
  }
];
