export interface User {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  isOnline: boolean;
  memberSince: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  game: string;
  category: 'Boosting' | 'Coaching' | 'Farming' | 'Missions';
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  rating: number;
  reviewsCount: number;
  deliveryTime: string;
  image: string;
  features: string[];
}

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'ShadowSlayer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shadow',
    rating: 4.9,
    reviewsCount: 128,
    isOnline: true,
    memberSince: 'Jan 2023',
  },
  {
    id: 'u2',
    name: 'ViperBoost',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Viper',
    rating: 4.8,
    reviewsCount: 85,
    isOnline: false,
    memberSince: 'Mar 2023',
  },
];

export const MOCK_SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Radiant Rank Boosting - Solo/Duo Queue',
    description: 'Professional Valorant rank boosting up to Radiant. High win rate, VPN protection, and offline mode included.',
    price: 45,
    game: 'Valorant',
    category: 'Boosting',
    sellerId: 'u1',
    sellerName: 'ShadowSlayer',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shadow',
    rating: 4.9,
    reviewsCount: 42,
    deliveryTime: '2-3 Days',
    image: 'https://picsum.photos/seed/valorant/800/600',
    features: ['VPN Protection', 'Offline Mode', 'Daily Updates', 'Solo/Duo Queue'],
  },
  {
    id: 's2',
    title: 'Challenger Coaching Session - Mid Lane Focus',
    description: 'Learn the secrets of the mid lane from a multi-season Challenger player. VOD review and live game analysis.',
    price: 30,
    game: 'League of Legends',
    category: 'Coaching',
    sellerId: 'u2',
    sellerName: 'ViperBoost',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Viper',
    rating: 4.8,
    reviewsCount: 28,
    deliveryTime: '1 Hour',
    image: 'https://picsum.photos/seed/lol/800/600',
    features: ['VOD Review', 'Live Coaching', 'Matchup Guide', 'Discord Support'],
  },
  {
    id: 's3',
    title: 'GTA V Online Money Farming - 10M Package',
    description: 'Safe and fast money farming for GTA V Online. No cheats or mods used, purely through efficient heist rotations.',
    price: 20,
    game: 'GTA V',
    category: 'Farming',
    sellerId: 'u1',
    sellerName: 'ShadowSlayer',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shadow',
    rating: 4.7,
    reviewsCount: 156,
    deliveryTime: '24 Hours',
    image: 'https://picsum.photos/seed/gtav/800/600',
    features: ['No Mods', 'Safe Method', 'Fast Delivery', 'Bonus RP'],
  },
  {
    id: 's4',
    title: 'Apex Legends Predator Badge Service',
    description: 'Get your 4k damage and 20 kill badges with our professional team. Guaranteed results or money back.',
    price: 60,
    game: 'Apex Legends',
    category: 'Missions',
    sellerId: 'u2',
    sellerName: 'ViperBoost',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Viper',
    rating: 5.0,
    reviewsCount: 12,
    deliveryTime: '12 Hours',
    image: 'https://picsum.photos/seed/apex/800/600',
    features: ['4k Badge', '20 Kill Badge', 'Fast Service', 'Stream Available'],
  },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u3',
    userName: 'GamerPro99',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Gamer',
    rating: 5,
    comment: 'Incredible service! Got from Diamond to Immortal in just 2 days. Very professional.',
    date: '2 days ago',
  },
  {
    id: 'r2',
    userId: 'u4',
    userName: 'CasualPlayer',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casual',
    rating: 4,
    comment: 'Good coaching, learned a lot about wave management. Highly recommend.',
    date: '1 week ago',
  },
];
