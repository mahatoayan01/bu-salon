export type ServiceCategory =
  | 'Hair'
  | 'Nails'
  | 'Skin & Spa'
  | 'Makeup & Bridal'
  | "Men's Grooming";

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface SalonImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Interior' | 'Exterior' | 'Nails' | 'Hair' | 'Skin & Spa' | 'Makeup & Bridal' | "Men's Grooming";
  source: 'google-maps' | 'sample-ai';
  isSample: boolean;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  /** Clearly marked placeholder until the salon owner enters exact pricing */
  priceLabel: string;
  /** Numeric demo amount used only for the static demo checkout & owner revenue preview */
  demoEstimate: number;
  image: string;
  imageAlt: string;
  isSampleImage: boolean;
  popular?: boolean;
}

export interface PackageOffer {
  id: string;
  title: string;
  tag: 'Bridal' | 'Party' | 'Groom';
  subtitle: string;
  includes: string[];
  duration: string;
  priceLabel: string;
  demoEstimate: number;
  image: string;
  imageAlt: string;
  isSampleImage: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  specialty: string;
  note: string;
  /** Leave empty to display the neutral monogram avatar; add a local /images/... path when real staff portraits are ready */
  photo?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  rating: number;
  timeAgo: string;
  text: string;
  serviceTag?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DemoBooking {
  id: string;
  customerName: string;
  customerPhone: string;
  services: string[];
  stylist: string;
  date: string;
  timeSlot: string;
  status: BookingStatus;
  paymentMethod: 'Pay at Salon' | 'Demo Online UPI / Card';
  paymentStatus: 'Demo Paid' | 'Pay at Salon' | 'Pending';
  amountLabel: string;
  demoAmount: number;
  createdAt: string;
}

export const SALON_DATA = {
  brand: {
    name: 'B U Salon',
    stylizedName: 'B·U SALON',
    tagline: 'Be You Salon — Family Salon & Bridal Studio',
    establishedYear: '2019',
    category: 'Unisex Family Salon & Bridal Studio',
    shortStory:
      'Founded in 2019 in the heart of Suchitra–Kompally, B U Salon (Be You Salon) is a welcoming, women-owned unisex salon and bridal studio known for tailored haircuts, deeply restorative hair spas, bespoke nail art, and unhurried hospitality.',
    highlights: [
      'Women-owned & LGBTQ+ friendly',
      'Wheelchair-accessible entrance, seating & parking',
      'Complimentary Wi-Fi & refreshments',
      'Free on-site parking at Hotel KASS',
    ],
  },

  contact: {
    phoneDisplay: '090141 13750',
    phoneHref: 'tel:+919014113750',
    whatsappNumber: '919014113750',
    whatsappMessage: 'Hi B U Salon, I would like to book an appointment.',
    emailPlaceholder: 'hello@busalon-suchitra.example (update with salon email)',
    addressLine1: '1st Floor, KASS Hotel Building, NH 44, HT Rd',
    addressLine2: 'Suchitra, Petbasheerabad, Kompally, Secunderabad, Telangana 500067',
    plusCode: 'GF8J+FG Secunderabad, Telangana',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=B%20U%20Salon&query_place_id=ChIJyUy_ogabyzsRjEtedHZzU8s',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=B+U+Salon+Suchitra+Kompally+Secunderabad&output=embed',
    rating: 4.7,
    reviewCount: 1039,
    legacyBusinessSite: 'http://be-u-salon-suchitra-best-salon-in-suchitra.business.site/',
  },

  socials: {
    instagram: {
      handle: '@busalon.suchitra (placeholder — add your Instagram handle)',
      url: '#instagram-placeholder',
    },
    facebook: {
      handle: 'B U Salon Suchitra (placeholder — add your Facebook page)',
      url: '#facebook-placeholder',
    },
    whatsapp: {
      label: 'Chat on WhatsApp',
      url: 'https://wa.me/919014113750?text=Hi%20B%20U%20Salon%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.',
    },
  },

  hours: [
    { day: 'Monday', time: '10:00 AM – 9:00 PM' },
    { day: 'Tuesday', time: '10:00 AM – 9:00 PM' },
    { day: 'Wednesday', time: '10:00 AM – 9:00 PM' },
    { day: 'Thursday', time: '10:00 AM – 9:00 PM' },
    { day: 'Friday', time: '10:00 AM – 9:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 9:00 PM' },
    { day: 'Sunday', time: '9:00 AM – 9:00 PM' },
  ],

  categories: [
    'Hair',
    'Nails',
    'Skin & Spa',
    'Makeup & Bridal',
    "Men's Grooming",
  ] as ServiceCategory[],

  gallery: [
    {
      id: 'gal-styling-floor',
      src: '/images/bu-salon-interior-styling-01.jpg',
      alt: 'B U Salon main hair styling floor with full-height mirrors and black leather styling chairs',
      caption: 'Main Hair Styling Floor — Suchitra Studio',
      category: 'Interior',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-nails-burgundy',
      src: '/images/bu-salon-nails-burgundy-01.jpg',
      alt: 'Deep burgundy cat-eye gel nail extensions crafted at B U Salon',
      caption: 'Cat-Eye Gel Extensions (Real Salon Work)',
      category: 'Nails',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-nails-gemstone',
      src: '/images/bu-salon-nails-gemstone-01.jpg',
      alt: 'Bejeweled 3D gemstone glitter nail extensions at B U Salon',
      caption: '3D Gemstone Bridal Nail Art (Real Salon Work)',
      category: 'Nails',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-shampoo-station',
      src: '/images/bu-salon-interior-shampoo-01.jpg',
      alt: 'B U Salon hair wash station with BE YOU SALON Family Salon & Bridal Studio emblem',
      caption: 'Hair Wash & Spa Zone',
      category: 'Interior',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-pedicure-room',
      src: '/images/bu-salon-interior-pedicure-01.jpg',
      alt: 'Dedicated pedicure suite at B U Salon with comfortable armchairs and ceramic foot basins',
      caption: 'Dedicated Pedicure Suite',
      category: 'Interior',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-hex-mirrors',
      src: '/images/bu-salon-interior-mirrors-01.jpg',
      alt: 'Hexagonal LED-backlit mirrors and world-map feature wall inside B U Salon',
      caption: 'LED Mirror Styling Bay',
      category: 'Interior',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-nails-art-sign',
      src: '/images/bu-salon-nails-art-01.jpg',
      alt: 'Custom themed nail art with B U Salon wall signage in background',
      caption: 'Custom Nail Art Studio (Real Salon Work)',
      category: 'Nails',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-nails-festive',
      src: '/images/bu-salon-nails-festive-01.jpg',
      alt: 'Festive manicure and pedicure set done at B U Salon',
      caption: 'Festive Manicure & Pedicure (Real Salon Work)',
      category: 'Nails',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-spa-lounge',
      src: '/images/bu-salon-interior-lounge-01.jpg',
      alt: 'Pedicure and spa lounge with rolled towels and hair care product displays',
      caption: 'Spa & Product Lounge',
      category: 'Interior',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-exterior-signboard',
      src: '/images/bu-salon-exterior-signboard-01.jpg',
      alt: 'B U Salon exterior signboard on 1st floor of KASS Hotel Building, Suchitra',
      caption: '1st Floor, Hotel KASS Building — Suchitra',
      category: 'Exterior',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-exterior-balcony',
      src: '/images/bu-salon-exterior-balcony-01.jpg',
      alt: 'Close-up of B U Salon signboard and 1st floor balcony branding',
      caption: 'NH 44 Main Road Access',
      category: 'Exterior',
      source: 'google-maps',
      isSample: false,
    },
    {
      id: 'gal-sample-bridal',
      src: '/images/bu-salon-sample-bridal-makeup-01.jpg',
      alt: 'Sample editorial Indian bridal makeup look',
      caption: 'Bridal Studio Look (Sample Image)',
      category: 'Makeup & Bridal',
      source: 'sample-ai',
      isSample: true,
    },
  ] as SalonImage[],

  services: [
    {
      id: 'svc-haircut',
      name: 'Tailored Haircut & Blow-Dry',
      category: 'Hair',
      description: 'Precision consultation-led cut and signature styling for women, men, or kids.',
      duration: '45 mins',
      priceLabel: 'Price on consultation (set in salonData)',
      demoEstimate: 600,
      image: '/images/bu-salon-interior-styling-01.jpg',
      imageAlt: 'B U Salon main hair styling floor',
      isSampleImage: false,
      popular: true,
    },
    {
      id: 'svc-hair-spa',
      name: 'Deep Hydrating Hair Spa',
      category: 'Hair',
      description: 'Nourishing scalp and strand ritual to revive dry hair and calm scalp stress.',
      duration: '60 mins',
      priceLabel: 'Price on consultation (set in salonData)',
      demoEstimate: 1200,
      image: '/images/bu-salon-sample-hair-spa-01.jpg',
      imageAlt: 'Sample image of hair spa botanical bottles and warm towels',
      isSampleImage: true,
      popular: true,
    },
    {
      id: 'svc-hair-colour',
      name: 'Hair Colour & Global Highlights',
      category: 'Hair',
      description: 'Custom shade matching, root touch-ups, or dimensional global highlights.',
      duration: '120 mins',
      priceLabel: 'Starting from ₹ [Set Price]',
      demoEstimate: 3500,
      image: '/images/bu-salon-sample-hair-color-01.jpg',
      imageAlt: 'Sample image of dimensional balayage hair colour',
      isSampleImage: true,
      popular: true,
    },
    {
      id: 'svc-keratin',
      name: 'Keratin Smoothing Treatment',
      category: 'Hair',
      description: 'Frizz-taming keratin infusion for sleek, manageable, glossy hair.',
      duration: '150 mins',
      priceLabel: 'Starting from ₹ [Set Price]',
      demoEstimate: 4500,
      image: '/images/bu-salon-interior-shampoo-01.jpg',
      imageAlt: 'B U Salon hair wash and treatment station',
      isSampleImage: false,
    },
    {
      id: 'svc-head-massage',
      name: 'Relaxing Head Massage & Wash',
      category: 'Hair',
      description: 'Tension-relieving oil massage followed by gentle shampoo and conditioning.',
      duration: '30 mins',
      priceLabel: 'Price on consultation (set in salonData)',
      demoEstimate: 500,
      image: '/images/bu-salon-interior-shampoo-01.jpg',
      imageAlt: 'B U Salon shampoo and conditioning station',
      isSampleImage: false,
    },
    {
      id: 'svc-nail-extensions',
      name: "Acrylic & Cat-Eye Nail Extensions",
      category: 'Nails',
      description: 'Custom-length acrylic or gel extensions with magnetic cat-eye or glossy finish.',
      duration: '90 mins',
      priceLabel: 'Starting from ₹ [Set Price]',
      demoEstimate: 1800,
      image: '/images/bu-salon-nails-burgundy-01.jpg',
      imageAlt: 'Deep burgundy cat-eye gel nail extensions at B U Salon',
      isSampleImage: false,
      popular: true,
    },
    {
      id: 'svc-nail-art',
      name: 'Custom Reference Nail Art',
      category: 'Nails',
      description: 'Bespoke hand-painted, 3D gemstone, or reference-matched nail artistry.',
      duration: '75 mins',
      priceLabel: 'Price on consultation (set in salonData)',
      demoEstimate: 1500,
      image: '/images/bu-salon-nails-gemstone-01.jpg',
      imageAlt: 'Bejeweled 3D gemstone nail art done at B U Salon',
      isSampleImage: false,
      popular: true,
    },
    {
      id: 'svc-pedicure',
      name: 'Signature Spa Pedicure',
      category: 'Nails',
      description: 'Soothing foot soak, exfoliation, cuticle care, massage, and polish in our pedicure suite.',
      duration: '50 mins',
      priceLabel: 'Price on consultation (set in salonData)',
      demoEstimate: 900,
      image: '/images/bu-salon-interior-pedicure-01.jpg',
      imageAlt: 'B U Salon dedicated pedicure room',
      isSampleImage: false,
    },
    {
      id: 'svc-manicure',
      name: 'Classic & Gel Manicure',
      category: 'Nails',
      description: 'Clean shaping, cuticle refinement, hand massage, and long-wear polish.',
      duration: '40 mins',
      priceLabel: 'Price on consultation (set in salonData)',
      demoEstimate: 700,
      image: '/images/bu-salon-nails-festive-01.jpg',
      imageAlt: 'Festive manicure and pedicure at B U Salon',
      isSampleImage: false,
    },
    {
      id: 'svc-facial',
      name: 'Glow & Hydration Facial',
      category: 'Skin & Spa',
      description: 'Deep cleansing, gentle extraction, and calming mask tailored to your skin type.',
      duration: '60 mins',
      priceLabel: 'Price on consultation (set in salonData)',
      demoEstimate: 1600,
      image: '/images/bu-salon-sample-skin-facial-01.jpg',
      imageAlt: 'Sample image of skincare facial tools and botanical oil',
      isSampleImage: true,
      popular: true,
    },
    {
      id: 'svc-body-polish',
      name: 'Full Body Polish & Spa',
      category: 'Skin & Spa',
      description: 'Exfoliating and hydrating body ritual leaving skin smooth and luminous.',
      duration: '75 mins',
      priceLabel: 'Starting from ₹ [Set Price]',
      demoEstimate: 2200,
      image: '/images/bu-salon-interior-lounge-01.jpg',
      imageAlt: 'B U Salon spa and towel lounge',
      isSampleImage: false,
    },
    {
      id: 'svc-bridal-makeup',
      name: 'Bridal Makeup & Hair Styling',
      category: 'Makeup & Bridal',
      description: 'Complete bridal look with skin prep, HD/airbrush finish, hairstyling, and draping.',
      duration: '180 mins',
      priceLabel: 'Custom Bridal Quote (set in salonData)',
      demoEstimate: 12000,
      image: '/images/bu-salon-sample-bridal-makeup-01.jpg',
      imageAlt: 'Sample image of editorial Indian bridal makeup',
      isSampleImage: true,
      popular: true,
    },
    {
      id: 'svc-party-makeup',
      name: 'Party & Occasion Makeup',
      category: 'Makeup & Bridal',
      description: 'Soft-glam or festive makeup paired with blow-dry, waves, or updo.',
      duration: '90 mins',
      priceLabel: 'Starting from ₹ [Set Price]',
      demoEstimate: 3500,
      image: '/images/bu-salon-sample-bridal-makeup-01.jpg',
      imageAlt: 'Sample image of occasion makeup artistry',
      isSampleImage: true,
    },
    {
      id: 'svc-mens-cut-beard',
      name: "Men's Haircut & Beard Setting",
      category: "Men's Grooming",
      description: 'Sharp haircut paired with neat beard shaping, razor line-up, and hot towel finish.',
      duration: '45 mins',
      priceLabel: 'Price on consultation (set in salonData)',
      demoEstimate: 550,
      image: '/images/bu-salon-sample-mens-grooming-01.jpg',
      imageAlt: "Sample image of men's grooming shears and beard brush",
      isSampleImage: true,
      popular: true,
    },
    {
      id: 'svc-mens-beard-spa',
      name: 'Beard Trim & Head Massage',
      category: "Men's Grooming",
      description: 'Clean beard sculpt with a relaxing oil head massage.',
      duration: '35 mins',
      priceLabel: 'Price on consultation (set in salonData)',
      demoEstimate: 450,
      image: '/images/bu-salon-sample-mens-grooming-01.jpg',
      imageAlt: "Sample image of men's beard grooming tools",
      isSampleImage: true,
    },
  ] as ServiceItem[],

  packages: [
    {
      id: 'pkg-bridal',
      title: 'Bridal Studio Signature',
      tag: 'Bridal',
      subtitle: 'Pre-bridal glow, bespoke nail extensions, and wedding-day hair & makeup.',
      includes: [
        'Bridal Makeup & Hair Styling',
        'Custom Acrylic / Gel Nail Extensions',
        'Glow Facial & Full Body Polish',
        'Pre-event Consultation',
      ],
      duration: 'Multi-session',
      priceLabel: 'Custom Bridal Quote (update in salonData)',
      demoEstimate: 16500,
      image: '/images/bu-salon-sample-bridal-makeup-01.jpg',
      imageAlt: 'Sample image for Bridal Studio Signature package',
      isSampleImage: true,
    },
    {
      id: 'pkg-party',
      title: 'Party Ready Edit',
      tag: 'Party',
      subtitle: 'Effortless occasion glam for sangeet, receptions, and family celebrations.',
      includes: [
        'Party Makeup & Hair Styling',
        'Classic Manicure & Gel Polish',
        'Express Hydration Boost',
      ],
      duration: '2.5 hrs',
      priceLabel: 'Starting from ₹ [Set Package Price]',
      demoEstimate: 4800,
      image: '/images/bu-salon-nails-gemstone-01.jpg',
      imageAlt: 'Bejeweled nail art from B U Salon',
      isSampleImage: false,
    },
    {
      id: 'pkg-groom',
      title: 'Groom & Gentleman Ritual',
      tag: 'Groom',
      subtitle: 'Camera-ready haircut, sharp beard setting, facial glow, and manicure.',
      includes: [
        "Men's Haircut & Beard Setting",
        'Glow & Hydration Facial',
        'Classic Manicure & Head Massage',
      ],
      duration: '2 hrs',
      priceLabel: 'Starting from ₹ [Set Package Price]',
      demoEstimate: 2800,
      image: '/images/bu-salon-sample-mens-grooming-01.jpg',
      imageAlt: 'Sample image for Groom & Gentleman Ritual package',
      isSampleImage: true,
    },
  ] as PackageOffer[],

  team: [
    {
      id: 'team-akhila',
      name: 'Akhila',
      initials: 'AK',
      role: 'Senior Nail Artist',
      specialty: 'Acrylic Extensions, Cat-Eye & 3D Nail Art',
      note: 'Praised in Google Maps reviews for patience and exact reference execution.',
    },
    {
      id: 'team-vishal',
      name: 'Vishal',
      initials: 'VS',
      role: 'Senior Hair Stylist & Colourist',
      specialty: 'Hair Colour, Global Highlights & Hair Spa',
      note: 'Known for personalised shade guidance and restorative hair spa sessions.',
    },
    {
      id: 'team-priya',
      name: 'Priya',
      initials: 'PR',
      role: 'Hair & Skin Specialist',
      specialty: 'Tailored Haircuts & Glow Facials',
      note: 'Appreciated by clients for patient consultations and radiant facials.',
    },
    {
      id: 'team-mallishwari',
      name: 'Mallishwari',
      initials: 'ML',
      role: 'Spa & Esthetics Specialist',
      specialty: 'Spa Pedicures & Relaxing Facials',
      note: 'Celebrated for meticulous pedicure care and calming skin rituals.',
    },
    {
      id: 'team-kiran',
      name: 'Kiran',
      initials: 'KR',
      role: 'Hair Care & Scalp Stylist',
      specialty: 'Scalp Therapy & Hair Spa',
      note: 'Recommended by guests for targeted scalp care and hair fall reduction.',
    },
    {
      id: 'team-aman',
      name: 'Aman',
      initials: 'AM',
      role: 'Hair Stylist',
      specialty: 'Precision Haircuts & Styling',
      note: 'Praised for understanding the exact cut and look clients ask for.',
    },
    {
      id: 'team-sai',
      name: 'Sai',
      initials: 'SA',
      role: "Men's Grooming Specialist",
      specialty: 'Beard Setting & Men’s Haircuts',
      note: 'Known for neat, well-shaped beard styling and clean finishes.',
    },
    {
      id: 'team-ram',
      name: 'Ram',
      initials: 'RM',
      role: 'Nail & Hand Care Specialist',
      specialty: 'Manicures & Grooming Care',
      note: 'Recognised for relaxing, hygienic, and professional manicure sessions.',
    },
  ] as TeamMember[],

  reviews: [
    {
      id: 'rev-1',
      author: 'Manasa Reddy Bakka',
      rating: 5,
      timeAgo: '6 months ago',
      serviceTag: 'Hair Spa & Acrylic Nails',
      text: 'Had an amazing experience at this salon! The hair spa was deeply hydrating and relaxing, completely reviving my dry hair. Vishal did a great job. My nail extension technician - Akhila was incredibly patient and delivered a precise, beautiful design. The salon hygiene is top-notch and the staff doesn’t make you feel rushed.',
    },
    {
      id: 'rev-2',
      author: 'madhurima giri',
      rating: 5,
      timeAgo: '6 months ago',
      serviceTag: "Cat-Eye Nail Extensions",
      text: 'I had an amazing experience getting my nail art done here! My nail tech was Akhila, and she is absolutely wonderful. I brought in a sample reference picture, and she executed it flawlessly—it looks exactly like the photo!',
    },
    {
      id: 'rev-3',
      author: 'Swaroopa Bakka',
      rating: 5,
      timeAgo: '5 months ago',
      serviceTag: 'Facials, Pedicure & Nails',
      text: 'One of the best salons in Kompally and Suchitra! Priya did a wonderful facial that left my skin feeling refreshed and glowing. Mallishwari’s pedicure was relaxing and done with great attention to detail. Akhila did my nails beautifully.',
    },
    {
      id: 'rev-4',
      author: 'Ravinder Naidu',
      rating: 5,
      timeAgo: '1 month ago',
      serviceTag: 'Pedicure, Haircut & Colour',
      text: 'I have been visiting B-U Salon for many years now, and they never disappoint me. Recently I got my pedicure, haircut, hair colour and head massage — everything was really good. I’m 70 years old, and I really appreciate how patiently the staff take care of me at every step.',
    },
    {
      id: 'rev-5',
      author: 'rajeshwar reddy nareddy',
      rating: 5,
      timeAgo: '1 week ago',
      serviceTag: 'Hair Spa',
      text: 'Had an amazing hair spa with stylist Kiran! My hair fall has reduced significantly, and I no longer have any scalp issues. The salon offers excellent services with amazing hospitality and a very welcoming atmosphere.',
    },
    {
      id: 'rev-6',
      author: 'Vivek Reddy',
      rating: 5,
      timeAgo: '4 months ago',
      serviceTag: "Haircut, Beard & Manicure",
      text: 'Had a great experience at the salon. The haircut was done exactly as I wanted, the beard setting was neat and well-shaped by Sai, and the manicure service by Ram was also very relaxing and professional. The staff were polite, skilled, and maintained good hygiene throughout.',
    },
  ] as CustomerReview[],

  faqs: [
    {
      question: 'Do I need an appointment or do you accept walk-ins?',
      answer:
        'Appointments are recommended—especially on weekends and for nail extensions or bridal consultations—but we also welcome walk-in guests whenever a chair is available.',
    },
    {
      question: 'Where exactly is B U Salon located in Suchitra?',
      answer:
        'We are on the 1st Floor of the KASS Hotel Building on NH 44 (HT Road), Suchitra, Petbasheerabad, Kompally, Secunderabad 500067, with free on-site parking available.',
    },
    {
      question: 'Do you cater to both women and men?',
      answer:
        'Yes! B U Salon is a full-service unisex Family Salon & Bridal Studio offering women’s hair, skin, nails, and bridal makeup as well as men’s haircuts, beard setting, facials, and manicures.',
    },
    {
      question: 'What payment methods are accepted at the salon?',
      answer:
        'At the salon, we accept Google Pay (UPI), Credit Cards, Debit Cards, and cash. Online payments on this website are currently a demo preview only.',
    },
    {
      question: 'Is the salon wheelchair accessible and family-friendly?',
      answer:
        'Yes. Our space features a wheelchair-accessible entrance, seating, restroom, and car park, along with gender-neutral restrooms, free Wi-Fi, and a kid-friendly atmosphere.',
    },
  ] as FaqItem[],

  instagramPlaceholderPosts: [
    {
      id: 'ig-1',
      image: '/images/bu-salon-nails-burgundy-01.jpg',
      caption: 'Deep wine cat-eye extensions by Akhila ✨',
      tag: 'Real Salon Work',
    },
    {
      id: 'ig-2',
      image: '/images/bu-salon-nails-gemstone-01.jpg',
      caption: '3D gemstone bridal nails, custom crafted.',
      tag: 'Real Salon Work',
    },
    {
      id: 'ig-3',
      image: '/images/bu-salon-interior-styling-01.jpg',
      caption: 'Morning light across our Suchitra styling floor.',
      tag: 'Inside B·U',
    },
    {
      id: 'ig-4',
      image: '/images/bu-salon-sample-bridal-makeup-01.jpg',
      caption: 'Bridal Studio bookings open (Sample Image).',
      tag: 'Sample Image',
    },
  ],

  bookingTimeSlots: [
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:30 PM',
    '03:00 PM',
    '04:30 PM',
    '06:00 PM',
    '07:30 PM',
  ],

  demoOwnerAuth: {
    email: 'owner@busalon.demo',
    pin: '2019',
  },

  initialDemoBookings: [
    {
      id: 'BK-2019',
      customerName: 'Ananya Sharma (Demo)',
      customerPhone: '+91 98490 00112',
      services: ['Acrylic & Cat-Eye Nail Extensions', 'Signature Spa Pedicure'],
      stylist: 'Akhila',
      date: '2026-12-04',
      timeSlot: '11:00 AM',
      status: 'Confirmed',
      paymentMethod: 'Demo Online UPI / Card',
      paymentStatus: 'Demo Paid',
      amountLabel: '₹2,700 (Demo)',
      demoAmount: 2700,
      createdAt: '2026-12-04 09:15 AM',
    },
    {
      id: 'BK-2020',
      customerName: 'Karthik Rao (Demo)',
      customerPhone: '+91 98490 00245',
      services: ["Men's Haircut & Beard Setting"],
      stylist: 'Sai',
      date: '2026-12-04',
      timeSlot: '01:30 PM',
      status: 'Pending',
      paymentMethod: 'Pay at Salon',
      paymentStatus: 'Pay at Salon',
      amountLabel: '₹550 (Demo)',
      demoAmount: 550,
      createdAt: '2026-12-04 10:05 AM',
    },
    {
      id: 'BK-2021',
      customerName: 'Sneha Reddy (Demo)',
      customerPhone: '+91 98490 00389',
      services: ['Deep Hydrating Hair Spa', 'Glow & Hydration Facial'],
      stylist: 'Vishal',
      date: '2026-12-04',
      timeSlot: '04:30 PM',
      status: 'Completed',
      paymentMethod: 'Demo Online UPI / Card',
      paymentStatus: 'Demo Paid',
      amountLabel: '₹2,800 (Demo)',
      demoAmount: 2800,
      createdAt: '2026-12-03 06:40 PM',
    },
    {
      id: 'BK-2022',
      customerName: 'Meghana Nair (Demo)',
      customerPhone: '+91 98490 00477',
      services: ['Bridal Studio Signature'],
      stylist: 'Priya',
      date: '2026-12-05',
      timeSlot: '10:00 AM',
      status: 'Confirmed',
      paymentMethod: 'Demo Online UPI / Card',
      paymentStatus: 'Demo Paid',
      amountLabel: '₹16,500 (Demo)',
      demoAmount: 16500,
      createdAt: '2026-12-03 03:20 PM',
    },
  ] as DemoBooking[],
};
