export const BUSINESS_INFO = {
  name: 'Swaya',
  tagline: 'Ethnic, yet Modern. Every Occasion, Your Expression.',
  hindiTagline: 'परिधान को नई पहचान',
  address: '54, Ayub Khan - Choupla Rd, Civil Lines, Bareilly, Uttar Pradesh 243001',
  phoneDisplay: '+91 86305 23286',
  phoneRaw: '918630523286',
  whatsappNumber: '918630523286',
  instagramHandle: 'swaya_byswayamber',
  instagramUrl: 'https://instagram.com/swaya_byswayamber',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=54,+Ayub+Khan+-+Choupla+Rd,+Civil+Lines,+Bareilly,+Uttar+Pradesh+243001&output=embed',
  mapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=54+Ayub+Khan+Choupla+Rd+Civil+Lines+Bareilly+Uttar+Pradesh+243001',
};

export function getWhatsAppLink(message?: string): string {
  const defaultMsg =
    'Hello Swaya, I would love to enquire about your ethnic wear collection in Bareilly.';
  const text = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  objectPosition: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-banarasi-saree',
    image: '/src/assets/images/swaya_hero_saree_1797407393191.jpg',
    alt: 'Model wearing a deep wine Banarasi silk saree with antique gold zari border from Swaya Bareilly',
    objectPosition: 'center 22%',
    caption: 'Heirloom Banarasi Silk',
  },
  {
    id: 'slide-bridal-lehenga',
    image: '/src/assets/images/swaya_hero_lehenga_1797407393182.jpg',
    alt: 'Model wearing an ivory and champagne gold zardozi bridal lehenga from Swaya',
    objectPosition: 'center 18%',
    caption: 'Ivory Zardozi Bridal Couture',
  },
  {
    id: 'slide-anarkali-suit',
    image: '/src/assets/images/swaya_suit_anarkali_1797407393138.jpg',
    alt: 'Model wearing a burgundy wine silk Anarkali suit with intricate gold embroidery',
    objectPosition: 'center 15%',
    caption: 'Festive Silk Anarkali',
  },
  {
    id: 'slide-organza-saree',
    image: '/src/assets/images/swaya_organza_saree_1797407394562.jpg',
    alt: 'Model wearing a blush champagne hand-embroidered organza saree',
    objectPosition: 'center 15%',
    caption: 'Hand-Embroidered Organza',
  },
  {
    id: 'slide-modern-dress',
    image: '/src/assets/images/swaya_modern_dress_1797407394927.jpg',
    alt: 'Model wearing a contemporary Indo-western ivory draped cape dress',
    objectPosition: 'center 15%',
    caption: 'Modern Draped Silhouettes',
  },
];

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
}

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'exquisite-details',
    title: 'Exquisite details',
    description:
      'Fine zardozi, handwoven zari borders, and delicate pearl work finished by seasoned artisans.',
  },
  {
    id: 'every-occasion',
    title: 'Every occasion',
    description:
      'From intimate haldi mornings and sangeet nights to grand receptions and festive gatherings.',
  },
  {
    id: 'ethnic-yet-modern',
    title: 'Ethnic yet modern',
    description:
      'Heritage Indian textiles tailored into fluid, effortless silhouettes for today’s wardrobe.',
  },
];

export interface CollectionCategory {
  id: 'Sarees' | 'Lehengas' | 'Suits' | 'Dresses';
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export const COLLECTIONS: CollectionCategory[] = [
  {
    id: 'Sarees',
    title: 'Sarees',
    subtitle: 'Banarasi Silks & Handcrafted Organzas',
    image: '/src/assets/images/swaya_organza_saree_1797407394562.jpg',
    alt: 'Swaya Sarees collection featuring hand-embroidered blush champagne organza saree',
    objectPosition: 'center 14%',
  },
  {
    id: 'Lehengas',
    title: 'Lehengas',
    subtitle: 'Bridal & Festive Zardozi Ensembles',
    image: '/src/assets/images/swaya_hero_lehenga_1797407393182.jpg',
    alt: 'Swaya Lehengas collection featuring ivory and champagne gold embroidered bridal lehenga',
    objectPosition: 'center 16%',
  },
  {
    id: 'Suits',
    title: 'Suits',
    subtitle: 'Regal Anarkalis & Tailored Sets',
    image: '/src/assets/images/swaya_suit_anarkali_1797407393138.jpg',
    alt: 'Swaya Suits collection featuring deep wine burgundy embroidered silk Anarkali',
    objectPosition: 'center 14%',
  },
  {
    id: 'Dresses',
    title: 'Dresses',
    subtitle: 'Indo-Western Capes & Draped Gowns',
    image: '/src/assets/images/swaya_modern_dress_1797407394927.jpg',
    alt: 'Swaya Dresses collection featuring modern ivory silk draped cape dress',
    objectPosition: 'center 14%',
  },
];

export interface NewArrivalProduct {
  id: string;
  name: string;
  category: 'Sarees' | 'Lehengas' | 'Suits' | 'Dresses';
  fabricNote: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export const NEW_ARRIVALS: NewArrivalProduct[] = [
  {
    id: 'na-madhuri-saree',
    name: 'Madhuri Wine Banarasi Saree',
    category: 'Sarees',
    fabricNote: 'Pure Katan Silk · Antique Zari',
    image: '/src/assets/images/swaya_hero_saree_1797407393191.jpg',
    alt: 'Madhuri Wine Banarasi Saree with antique gold zari border',
    objectPosition: 'center 25%',
  },
  {
    id: 'na-noor-lehenga',
    name: 'Noor Ivory Zardozi Lehenga',
    category: 'Lehengas',
    fabricNote: 'Raw Silk · Hand Zardozi & Organza',
    image: '/src/assets/images/swaya_hero_lehenga_1797407393182.jpg',
    alt: 'Noor Ivory Zardozi Lehenga in raw silk and organza',
    objectPosition: 'center 20%',
  },
  {
    id: 'na-begum-anarkali',
    name: 'Begum Maroon Silk Anarkali',
    category: 'Suits',
    fabricNote: 'Chanderi Silk · Gota Patti',
    image: '/src/assets/images/swaya_suit_anarkali_1797407393138.jpg',
    alt: 'Begum Maroon Silk Anarkali suit with gold neckline embroidery',
    objectPosition: 'center 16%',
  },
  {
    id: 'na-ira-cape-dress',
    name: 'Ira Ivory Draped Cape Dress',
    category: 'Dresses',
    fabricNote: 'Crepe Silk · Champagne Threadwork',
    image: '/src/assets/images/swaya_modern_dress_1797407394927.jpg',
    alt: 'Ira Ivory Draped Cape Dress with champagne embroidery',
    objectPosition: 'center 16%',
  },
  {
    id: 'na-meher-organza',
    name: 'Meher Blush Pearl Organza Saree',
    category: 'Sarees',
    fabricNote: 'Tissue Organza · Pearl & Zari Border',
    image: '/src/assets/images/swaya_organza_saree_1797407394562.jpg',
    alt: 'Meher Blush Pearl Organza Saree with scalloped border',
    objectPosition: 'center 16%',
  },
  {
    id: 'na-atelier-trouser-edit',
    name: 'Zoya Boutique Bridal Trunk Edit',
    category: 'Lehengas',
    fabricNote: 'Bespoke Civil Lines Studio Curations',
    image: '/src/assets/images/swaya_boutique_interior_1797407394507.jpg',
    alt: 'Curated bridal lehengas and silk sarees displayed inside Swaya Civil Lines boutique',
    objectPosition: '35% center',
  },
];

export interface CustomerReview {
  id: string;
  name: string;
  occasion: string;
  city: string;
  rating: 5;
  quote: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Ananya Agarwal',
    occasion: 'Bridal Trousseau',
    city: 'Civil Lines, Bareilly',
    rating: 5,
    quote:
      'Found my engagement lehenga and three Banarasi sarees at Swaya. The craftsmanship and calm personal styling made choosing effortless.',
  },
  {
    id: 'rev-2',
    name: 'Meera Saxena',
    occasion: 'Wedding Guest Saree',
    city: 'Bareilly',
    rating: 5,
    quote:
      'Their organza and silk saree selection feels truly curated—nothing loud or repetitive, just timeless weaves with exquisite finishing.',
  },
  {
    id: 'rev-3',
    name: 'Ritika Malhotra',
    occasion: 'Sangeet Outfit',
    city: 'Rajendra Nagar, Bareilly',
    rating: 5,
    quote:
      'I picked a draped ivory cape dress for my sister’s sangeet and received compliments all evening. Modern yet rooted in tradition.',
  },
  {
    id: 'rev-4',
    name: 'Priya Khandelwal',
    occasion: 'Festive Anarkali',
    city: 'Bareilly',
    rating: 5,
    quote:
      'The maroon silk Anarkali I bought has the finest neckline embroidery. Alterations were ready on time with a flawless fit.',
  },
  {
    id: 'rev-5',
    name: 'Kavita Joshi',
    occasion: 'Family Wedding',
    city: 'Rampur',
    rating: 5,
    quote:
      'We travelled from Rampur on a friend’s recommendation and dressed four women in the family from Swaya. Worth every kilometre.',
  },
  {
    id: 'rev-6',
    name: 'Nidhi Sharma',
    occasion: 'Reception Gown',
    city: 'Civil Lines, Bareilly',
    rating: 5,
    quote:
      'Such a serene boutique atmosphere right in Civil Lines. They listen patiently and bring out pieces that match your exact taste.',
  },
  {
    id: 'rev-7',
    name: 'Shreya Rastogi',
    occasion: 'Bridal Mehendi',
    city: 'Bareilly',
    rating: 5,
    quote:
      'Loved the delicate gota and zari detailing on their suits. Every piece looks regal without feeling heavy to carry.',
  },
  {
    id: 'rev-8',
    name: 'Pooja Tandon',
    occasion: 'Anniversary Dinner',
    city: 'DD Puram, Bareilly',
    rating: 5,
    quote:
      'Finally a boutique in Bareilly that understands subtle luxury. Their Indo-western dresses are graceful and beautifully tailored.',
  },
  {
    id: 'rev-9',
    name: 'Divya Mishra',
    occasion: 'Trousseau Sarees',
    city: 'Haldwani',
    rating: 5,
    quote:
      'I first saw their collection on Instagram and messaged on WhatsApp. Visiting the store in person was an even better experience.',
  },
  {
    id: 'rev-10',
    name: 'Sneha Kapoor',
    occasion: 'Cocktail & Wedding',
    city: 'Bareilly',
    rating: 5,
    quote:
      'From the champagne silk drapes to the rich wine lehengas, Swaya’s palette and quality stand out completely.',
  },
];

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  label: string;
  objectPosition: string;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    image: '/src/assets/images/swaya_hero_saree_1797407393191.jpg',
    alt: 'Swaya deep wine Banarasi silk saree editorial post',
    label: 'Wine Banarasi Edit',
    objectPosition: 'center 22%',
  },
  {
    id: 'ig-2',
    image: '/src/assets/images/swaya_organza_saree_1797407394562.jpg',
    alt: 'Swaya blush champagne organza saree post',
    label: 'Champagne Organza',
    objectPosition: 'center 15%',
  },
  {
    id: 'ig-3',
    image: '/src/assets/images/swaya_hero_lehenga_1797407393182.jpg',
    alt: 'Swaya ivory bridal zardozi lehenga post',
    label: 'Royal Bridal Lehenga',
    objectPosition: 'center 18%',
  },
  {
    id: 'ig-4',
    image: '/src/assets/images/swaya_suit_anarkali_1797407393138.jpg',
    alt: 'Swaya maroon silk Anarkali suit post',
    label: 'Handworked Anarkali',
    objectPosition: 'center 15%',
  },
  {
    id: 'ig-5',
    image: '/src/assets/images/swaya_modern_dress_1797407394927.jpg',
    alt: 'Swaya modern ivory cape dress post',
    label: 'Modern Draped Cape',
    objectPosition: 'center 15%',
  },
  {
    id: 'ig-6',
    image: '/src/assets/images/swaya_boutique_interior_1797407394507.jpg',
    alt: 'Inside Swaya Civil Lines boutique in Bareilly',
    label: 'Civil Lines Atelier',
    objectPosition: 'center center',
  },
];
