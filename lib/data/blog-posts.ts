export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  category: string
  author: string
  date: string
  readTime: number
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Top 5 Hidden Gems in Europe You Must Visit',
    slug: 'top-5-hidden-gems-europe',
    excerpt: 'Discover lesser-known European destinations that offer authentic experiences away from crowded tourist spots.',
    content: 'Europe is full of amazing destinations beyond Paris and Rome. This guide explores five incredible hidden gems that offer authentic experiences, stunning landscapes, and rich cultural heritage. From charming villages in the Swiss Alps to coastal towns in Croatia, these destinations will make your European adventure unforgettable.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop',
    category: 'Destinations',
    author: 'Sarah Anderson',
    date: '2024-01-15',
    readTime: 5,
  },
  {
    id: '2',
    title: 'Essential Packing Guide for Tropical Vacations',
    slug: 'essential-packing-guide-tropical',
    excerpt: 'Learn what to pack for your tropical getaway with this comprehensive packing checklist and travel tips.',
    content: 'Packing for a tropical vacation requires careful planning to ensure you have everything you need while keeping luggage light. This comprehensive guide covers essential items, clothing recommendations, sun protection, and travel-friendly toiletries. Whether you\'re heading to Bali or the Caribbean, we\'ve got you covered with practical packing tips.',
    image: 'https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?w=800&h=600&fit=crop',
    category: 'Travel Tips',
    author: 'Maria Garcia',
    date: '2024-01-10',
    readTime: 6,
  },
  {
    id: '3',
    title: 'How to Spot Wildlife on Safari Like a Pro',
    slug: 'wildlife-safari-spotting-guide',
    excerpt: 'Master the art of wildlife spotting with expert tips and techniques used by professional safari guides.',
    content: 'Safari is an incredible experience, but spotting wildlife requires patience and knowledge. Learn how to identify animal tracks, understand animal behavior, and position yourself for the best viewing opportunities. This guide shares insider tips from experienced guides to help you maximize your safari adventure.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop',
    category: 'Destinations',
    author: 'James Thompson',
    date: '2024-01-05',
    readTime: 7,
  },
  {
    id: '4',
    title: 'Northern Lights Photography Guide',
    slug: 'northern-lights-photography',
    excerpt: 'Capture stunning Northern Lights photos with this comprehensive photography guide for aurora borealis.',
    content: 'Photographing the Northern Lights is a dream for many travelers. This guide covers camera settings, composition techniques, equipment recommendations, and the best locations to witness and photograph the aurora borealis. Learn from professional photographers who specialize in capturing this magical phenomenon.',
    image: 'https://images.unsplash.com/photo-1504681869696-d977211a0d4d?w=800&h=600&fit=crop',
    category: 'Travel Tips',
    author: 'Emma Wilson',
    date: '2023-12-28',
    readTime: 8,
  },
  {
    id: '5',
    title: 'Ancient Wonders: A Brief History of Machu Picchu',
    slug: 'history-machu-picchu',
    excerpt: 'Explore the fascinating history and mysteries of Peru\'s most iconic archaeological site.',
    content: 'Machu Picchu is one of the world\'s most impressive archaeological sites. This article explores its fascinating history, construction techniques, cultural significance, and the mysteries that still surround this ancient wonder. Understand why the Incas built this remarkable city and how it was rediscovered in modern times.',
    image: 'https://images.unsplash.com/photo-1493882957181-dff150f63fe8?w=800&h=600&fit=crop',
    category: 'Destinations',
    author: 'Carlos Rodriguez',
    date: '2023-12-20',
    readTime: 6,
  },
  {
    id: '6',
    title: 'Budget Travel Tips: Visiting Japan Affordably',
    slug: 'budget-travel-japan',
    excerpt: 'Experience Japan on a budget with practical tips for affordable accommodation, food, and attractions.',
    content: 'Japan doesn\'t have to be expensive! This guide shares practical strategies for visiting Japan on a budget without compromising on experiences. Learn about affordable accommodations, cheap eats, free attractions, and how to use JR passes effectively. Discover hidden gems that offer authentic experiences without breaking the bank.',
    image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9d4?w=800&h=600&fit=crop',
    category: 'Travel Tips',
    author: 'Yuki Tanaka',
    date: '2023-12-15',
    readTime: 7,
  },
  {
    id: '7',
    title: 'Why Costa Rica is the Perfect Eco-Tourism Destination',
    slug: 'costa-rica-eco-tourism',
    excerpt: 'Discover why Costa Rica is a leading eco-tourism destination and how to travel sustainably.',
    content: 'Costa Rica is renowned for its commitment to sustainability and eco-tourism. This article explores the country\'s conservation efforts, eco-friendly lodges, and sustainable tourism practices. Learn how to travel responsibly in Costa Rica while supporting local communities and protecting the pristine rainforests.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    category: 'Travel Tips',
    author: 'Isabella Martinez',
    date: '2023-12-10',
    readTime: 6,
  },
  {
    id: '8',
    title: 'The Best Time to Visit Popular Destinations',
    slug: 'best-time-visit-destinations',
    excerpt: 'Plan your perfect trip with our guide to the best times to visit popular global destinations.',
    content: 'Timing is everything when it comes to travel. This comprehensive guide covers the best times to visit popular destinations around the world, including weather patterns, crowd levels, and special events. Whether you\'re planning a beach vacation or a cultural tour, find out when to travel for the best experience.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop',
    category: 'Destinations',
    author: 'Michael Chen',
    date: '2023-12-05',
    readTime: 5,
  },
]
