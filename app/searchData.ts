// Search data for the entire website
export interface SearchItem {
  id: string;
  title: string;
  description: string;
  type: 'product' | 'page' | 'category';
  url: string;
  category?: string;
  price?: string;
  tags: string[];
}

// Product data from all categories
const products = [
  // Sports Shoes
  {
    id: 'sports-1',
    title: 'Pro Runner X',
    description: 'Designed for speed, comfort, and durability.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 5,499',
    tags: ['running', 'speed', 'comfort', 'durability', 'sports', 'athletic']
  },
  {
    id: 'sports-2',
    title: 'Trail Master',
    description: 'Built for rough trails and off-road stability.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 5,999',
    tags: ['trail', 'off-road', 'stability', 'sports', 'outdoor', 'hiking']
  },
  {
    id: 'sports-3',
    title: 'PowerFlex',
    description: 'Flexible sole with high grip for training sessions.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 4,799',
    tags: ['training', 'flexible', 'grip', 'sports', 'workout', 'gym']
  },
  {
    id: 'sports-4',
    title: 'Core Sprint',
    description: 'Lightweight runners for daily jogs.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 3,899',
    tags: ['lightweight', 'running', 'daily', 'jogging', 'sports', 'casual']
  },
  {
    id: 'sports-5',
    title: 'Enduro Max',
    description: 'Engineered for long-distance running.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 6,199',
    tags: ['endurance', 'long-distance', 'running', 'sports', 'marathon']
  },
  {
    id: 'sports-6',
    title: 'GripZone',
    description: 'All-court shoes with advanced grip tech.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 4,999',
    tags: ['all-court', 'grip', 'basketball', 'sports', 'indoor', 'court']
  },
  {
    id: 'sports-7',
    title: 'AirStride',
    description: 'Mesh body with air cushion soles.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 5,299',
    tags: ['mesh', 'air cushion', 'comfort', 'sports', 'breathable']
  },
  {
    id: 'sports-8',
    title: 'Xtreme Court',
    description: 'Stability and comfort for indoor sports.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 4,399',
    tags: ['indoor', 'stability', 'comfort', 'sports', 'court', 'xtreme']
  },
  {
    id: 'sports-9',
    title: 'Bounce Pro',
    description: 'High-impact sole perfect for cardio and HIIT.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 4,899',
    tags: ['high-impact', 'cardio', 'HIIT', 'sports', 'workout', 'bounce']
  },
  {
    id: 'sports-10',
    title: 'AthletiQ Trainer',
    description: 'Cross-training shoes with superior support.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 5,099',
    tags: ['cross-training', 'support', 'sports', 'athletic', 'trainer']
  },
  {
    id: 'sports-11',
    title: 'Velocity Boost',
    description: 'Streamlined shoes for runners and sprinters.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 6,499',
    tags: ['velocity', 'sprint', 'running', 'sports', 'boost', 'streamlined']
  },
  {
    id: 'sports-12',
    title: 'HydroGrip',
    description: 'Ideal for wet conditions and water sports.',
    type: 'product' as const,
    url: '/shop/sports',
    category: 'sports',
    price: 'Rs. 3,799',
    tags: ['water', 'wet', 'hydro', 'grip', 'sports', 'waterproof']
  },

  // Sneakers
  {
    id: 'sneakers-1',
    title: 'Urban Street',
    description: 'Classic street style with modern comfort.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 4,299',
    tags: ['urban', 'street', 'classic', 'sneakers', 'casual', 'modern']
  },
  {
    id: 'sneakers-2',
    title: 'Retro Wave',
    description: 'Vintage-inspired design with contemporary flair.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 5,199',
    tags: ['retro', 'vintage', 'wave', 'sneakers', 'classic', 'contemporary']
  },
  {
    id: 'sneakers-3',
    title: 'Tech Runner',
    description: 'Advanced technology meets everyday comfort.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 6,899',
    tags: ['tech', 'technology', 'runner', 'sneakers', 'advanced', 'comfort']
  },
  {
    id: 'sneakers-4',
    title: 'Cloud Step',
    description: 'Lightweight cushioning for all-day wear.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 4,599',
    tags: ['cloud', 'lightweight', 'cushioning', 'sneakers', 'all-day', 'comfort']
  },
  {
    id: 'sneakers-5',
    title: 'Neon Glow',
    description: 'Bold colors with LED lighting effects.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 7,299',
    tags: ['neon', 'glow', 'LED', 'bold', 'sneakers', 'lighting', 'colors']
  },
  {
    id: 'sneakers-6',
    title: 'Minimalist',
    description: 'Clean design with essential functionality.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 3,899',
    tags: ['minimalist', 'clean', 'simple', 'sneakers', 'essential', 'design']
  },
  {
    id: 'sneakers-7',
    title: 'Air Max',
    description: 'Maximum air cushioning for ultimate comfort.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 8,199',
    tags: ['air', 'max', 'cushioning', 'comfort', 'sneakers', 'maximum']
  },
  {
    id: 'sneakers-8',
    title: 'Street Beat',
    description: 'Rhythm and style for the urban dancer.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 5,599',
    tags: ['street', 'beat', 'dance', 'urban', 'sneakers', 'rhythm', 'style']
  },
  {
    id: 'sneakers-9',
    title: 'Future Flex',
    description: 'Next-generation flexibility and support.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 6,299',
    tags: ['future', 'flex', 'next-gen', 'flexibility', 'sneakers', 'support']
  },
  {
    id: 'sneakers-10',
    title: 'Classic Canvas',
    description: 'Timeless canvas design for everyday wear.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 2,999',
    tags: ['classic', 'canvas', 'timeless', 'everyday', 'sneakers', 'casual']
  },
  {
    id: 'sneakers-11',
    title: 'Elite Pro',
    description: 'Professional grade sneakers for serious athletes.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 9,999',
    tags: ['elite', 'pro', 'professional', 'athletes', 'sneakers', 'serious']
  },
  {
    id: 'sneakers-12',
    title: 'Comfort Zone',
    description: 'Ultimate comfort for long hours of wear.',
    type: 'product' as const,
    url: '/shop/sneakers',
    category: 'sneakers',
    price: 'Rs. 4,899',
    tags: ['comfort', 'zone', 'long hours', 'sneakers', 'ultimate', 'wear']
  },

  // Casual Shoes
  {
    id: 'casual-1',
    title: 'Weekend Walk',
    description: 'Perfect for weekend adventures and casual outings.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 3,599',
    tags: ['weekend', 'walk', 'casual', 'adventures', 'outings', 'comfort']
  },
  {
    id: 'casual-2',
    title: 'City Stroll',
    description: 'Urban comfort for city exploration.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 4,199',
    tags: ['city', 'stroll', 'urban', 'exploration', 'casual', 'comfort']
  },
  {
    id: 'casual-3',
    title: 'Beach Vibes',
    description: 'Relaxed style perfect for beach days.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 2,899',
    tags: ['beach', 'vibes', 'relaxed', 'casual', 'summer', 'comfort']
  },
  {
    id: 'casual-4',
    title: 'Mountain Trail',
    description: 'Rugged comfort for outdoor adventures.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 5,299',
    tags: ['mountain', 'trail', 'rugged', 'outdoor', 'casual', 'adventures']
  },
  {
    id: 'casual-5',
    title: 'Desert Walk',
    description: 'Breathable design for hot climates.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 3,899',
    tags: ['desert', 'walk', 'breathable', 'hot', 'casual', 'climate']
  },
  {
    id: 'casual-6',
    title: 'Forest Path',
    description: 'Natural materials for nature lovers.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 4,599',
    tags: ['forest', 'path', 'natural', 'nature', 'casual', 'materials']
  },
  {
    id: 'casual-7',
    title: 'Riverside',
    description: 'Water-resistant comfort for riverside walks.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 4,899',
    tags: ['riverside', 'water-resistant', 'walks', 'casual', 'comfort']
  },
  {
    id: 'casual-8',
    title: 'Sunset Drive',
    description: 'Evening comfort for sunset drives.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 3,299',
    tags: ['sunset', 'drive', 'evening', 'casual', 'comfort', 'relaxed']
  },
  {
    id: 'casual-9',
    title: 'Meadow Walk',
    description: 'Soft comfort for meadow explorations.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 3,799',
    tags: ['meadow', 'walk', 'soft', 'explorations', 'casual', 'comfort']
  },
  {
    id: 'casual-10',
    title: 'Coastal Breeze',
    description: 'Fresh comfort for coastal walks.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 4,099',
    tags: ['coastal', 'breeze', 'fresh', 'walks', 'casual', 'comfort']
  },
  {
    id: 'casual-11',
    title: 'Valley Trek',
    description: 'Sturdy comfort for valley treks.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 5,599',
    tags: ['valley', 'trek', 'sturdy', 'casual', 'comfort', 'outdoor']
  },
  {
    id: 'casual-12',
    title: 'Garden Path',
    description: 'Gentle comfort for garden walks.',
    type: 'product' as const,
    url: '/shop/casual',
    category: 'casual',
    price: 'Rs. 2,999',
    tags: ['garden', 'path', 'gentle', 'walks', 'casual', 'comfort']
  },

  // Formal Shoes
  {
    id: 'formal-1',
    title: 'Executive Black',
    description: 'Professional black leather for business meetings.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 8,999',
    tags: ['executive', 'black', 'professional', 'leather', 'business', 'formal']
  },
  {
    id: 'formal-2',
    title: 'Boardroom Brown',
    description: 'Classic brown leather for boardroom presentations.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 9,299',
    tags: ['boardroom', 'brown', 'classic', 'leather', 'presentations', 'formal']
  },
  {
    id: 'formal-3',
    title: 'Oxford Classic',
    description: 'Traditional Oxford design for formal occasions.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 10,999',
    tags: ['oxford', 'classic', 'traditional', 'formal', 'occasions', 'elegant']
  },
  {
    id: 'formal-4',
    title: 'Derby Elegance',
    description: 'Elegant Derby shoes for sophisticated events.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 11,299',
    tags: ['derby', 'elegance', 'sophisticated', 'events', 'formal', 'elegant']
  },
  {
    id: 'formal-5',
    title: 'Loafer Premium',
    description: 'Premium leather loafers for casual formal wear.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 7,899',
    tags: ['loafer', 'premium', 'leather', 'casual formal', 'comfort', 'style']
  },
  {
    id: 'formal-6',
    title: 'Monk Strap',
    description: 'Unique monk strap design for distinctive style.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 12,999',
    tags: ['monk strap', 'unique', 'distinctive', 'style', 'formal', 'elegant']
  },
  {
    id: 'formal-7',
    title: 'Brogue Heritage',
    description: 'Heritage brogue design with modern comfort.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 13,299',
    tags: ['brogue', 'heritage', 'modern', 'comfort', 'formal', 'classic']
  },
  {
    id: 'formal-8',
    title: 'Chelsea Boot',
    description: 'Classic Chelsea boot for versatile formal wear.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 14,999',
    tags: ['chelsea', 'boot', 'classic', 'versatile', 'formal', 'elegant']
  },
  {
    id: 'formal-9',
    title: 'Cap Toe',
    description: 'Traditional cap toe design for business formal.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 9,899',
    tags: ['cap toe', 'traditional', 'business', 'formal', 'classic', 'professional']
  },
  {
    id: 'formal-10',
    title: 'Wingtip Classic',
    description: 'Classic wingtip design for sophisticated style.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 15,299',
    tags: ['wingtip', 'classic', 'sophisticated', 'style', 'formal', 'elegant']
  },
  {
    id: 'formal-11',
    title: 'Saddle Shoe',
    description: 'Unique saddle design for distinctive formal wear.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 8,599',
    tags: ['saddle', 'unique', 'distinctive', 'formal', 'style', 'elegant']
  },
  {
    id: 'formal-12',
    title: 'Tassel Loafer',
    description: 'Elegant tassel loafer for refined casual formal.',
    type: 'product' as const,
    url: '/shop/formal',
    category: 'formal',
    price: 'Rs. 10,599',
    tags: ['tassel', 'loafer', 'elegant', 'refined', 'casual formal', 'style']
  }
];

// Pages and categories
const pages = [
  {
    id: 'home',
    title: 'Home',
          description: 'Welcome to your premium footwear destination',
    type: 'page' as const,
    url: '/',
          tags: ['home', 'main', 'welcome', 'footwear', 'premium']
  },
  {
    id: 'shop',
    title: 'Shop',
    description: 'Browse our complete collection of shoes',
    type: 'page' as const,
    url: '/shop/sneakers',
    tags: ['shop', 'collection', 'browse', 'shoes', 'products']
  },
  {
    id: 'sneakers',
    title: 'Sneakers',
    description: 'Modern and classic sneakers for every style',
    type: 'category' as const,
    url: '/shop/sneakers',
    tags: ['sneakers', 'casual', 'modern', 'classic', 'style', 'comfort']
  },
  {
    id: 'sports',
    title: 'Sports',
    description: 'High-performance athletic shoes for all sports',
    type: 'category' as const,
    url: '/shop/sports',
    tags: ['sports', 'athletic', 'performance', 'running', 'training', 'fitness']
  },
  {
    id: 'casual',
    title: 'Casual',
    description: 'Comfortable casual shoes for everyday wear',
    type: 'category' as const,
    url: '/shop/casual',
    tags: ['casual', 'comfortable', 'everyday', 'wear', 'relaxed', 'style']
  },
  {
    id: 'formal',
    title: 'Formal',
    description: 'Elegant formal shoes for professional occasions',
    type: 'category' as const,
    url: '/shop/formal',
    tags: ['formal', 'elegant', 'professional', 'business', 'occasions', 'classic']
  },

  {
    id: 'collections',
    title: 'Collections',
    description: 'Curated collections of premium footwear',
    type: 'page' as const,
    url: '/collections',
    tags: ['collections', 'curated', 'premium', 'footwear', 'special', 'exclusive']
  },
  {
    id: 'about-us',
    title: 'About Us',
          description: 'Learn about us and our commitment to quality',
    type: 'page' as const,
    url: '/about-us',
          tags: ['about', 'company', 'quality', 'commitment', 'story']
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    description: 'Get in touch with our customer support team',
    type: 'page' as const,
    url: '/contact-us',
    tags: ['contact', 'support', 'help', 'customer service', 'get in touch']
  },
  {
    id: 'faq',
    title: 'FAQ',
    description: 'Frequently asked questions and answers',
    type: 'page' as const,
    url: '/faq',
    tags: ['faq', 'questions', 'answers', 'help', 'support', 'information']
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    description: 'Our privacy policy and data protection practices',
    type: 'page' as const,
    url: '/privacy',
    tags: ['privacy', 'policy', 'data', 'protection', 'legal', 'information']
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    description: 'Terms and conditions for using our services',
    type: 'page' as const,
    url: '/terms',
    tags: ['terms', 'service', 'conditions', 'legal', 'agreement', 'policy']
  },

  {
    id: 'track-order',
    title: 'Track Order',
    description: 'Track your order status and delivery',
    type: 'page' as const,
    url: '/track-order',
    tags: ['track', 'order', 'delivery', 'status', 'shipping', 'package']
  }
];

// Combine all search data
export const searchData: SearchItem[] = [...products, ...pages];

// Search function
export const searchItems = (query: string): SearchItem[] => {
  const searchTerm = query.toLowerCase().trim();
  
  if (!searchTerm) return [];

  return searchData.filter(item => {
    // Search in title
    if (item.title.toLowerCase().includes(searchTerm)) return true;
    
    // Search in description
    if (item.description.toLowerCase().includes(searchTerm)) return true;
    
    // Search in tags
    if (item.tags.some(tag => tag.toLowerCase().includes(searchTerm))) return true;
    
    // Search in category
    if (item.category && item.category.toLowerCase().includes(searchTerm)) return true;
    
    // Search in price (for products)
    if (item.price && item.price.toLowerCase().includes(searchTerm)) return true;
    
    return false;
  });
};

// Get search suggestions
export const getSearchSuggestions = (query: string): string[] => {
  const searchTerm = query.toLowerCase().trim();
  
  if (!searchTerm) return [];

  const suggestions = new Set<string>();
  
  searchData.forEach(item => {
    // Add matching titles
    if (item.title.toLowerCase().includes(searchTerm)) {
      suggestions.add(item.title);
    }
    
    // Add matching tags
    item.tags.forEach(tag => {
      if (tag.toLowerCase().includes(searchTerm)) {
        suggestions.add(tag);
      }
    });
    
    // Add matching categories
    if (item.category && item.category.toLowerCase().includes(searchTerm)) {
      suggestions.add(item.category);
    }
  });
  
  return Array.from(suggestions).slice(0, 10); // Limit to 10 suggestions
};
