export const mockData = {
  boxes: [
    {
      id: 'artisan-coffee',
      niche: 'Coffee Enthusiast',
      title: 'Artisan Coffee Discovery',
      description: 'Rare beans from micro-roasters worldwide',
      image: '☕',
      price: 35,
      rating: 4.8,
      items: ['Single-origin coffee', 'Tasting notes', 'Brewing guide', 'Artisan treat']
    },
    {
      id: 'vintage-vinyl',
      niche: 'Music Collector',
      title: 'Vintage Vinyl Vault',
      description: 'Curated records from forgotten eras',
      image: '🎵',
      price: 45,
      rating: 4.9,
      items: ['Rare vinyl record', 'Artist biography', 'Collector card', 'Care kit']
    },
    {
      id: 'garden-herbs',
      niche: 'Urban Gardener',
      title: 'Herb Garden Essentials',
      description: 'Everything for your indoor herb garden',
      image: '🌿',
      price: 28,
      rating: 4.7,
      items: ['Heirloom seeds', 'Organic fertilizer', 'Growing guide', 'Mini pot']
    },
    {
      id: 'craft-spirits',
      niche: 'Craft Spirits',
      title: 'Small Batch Spirits',
      description: 'Artisanal spirits from boutique distilleries',
      image: '🥃',
      price: 65,
      rating: 4.9,
      items: ['50ml spirit sample', 'Tasting notes', 'Distillery story', 'Cocktail recipe']
    }
  ],
  
  plans: [
    {
      id: 'basic',
      name: 'Discovery',
      price: 30,
      description: 'Perfect for trying new niches',
      features: ['1 box per month', 'Basic curation', 'Community access']
    },
    {
      id: 'premium',
      name: 'Connoisseur',
      price: 50,
      description: 'For passionate enthusiasts',
      features: ['1 box per month', 'Premium curation', 'Exclusive items', 'Early access', 'Member events']
    }
  ],

  products: [
    {
      id: 'ethiopian-beans',
      name: 'Ethiopian Heirloom Beans',
      description: 'Single-origin beans from ancient varietals',
      imageUrl: '☕',
      niche: 'Coffee Enthusiast'
    },
    {
      id: 'jazz-vinyl',
      name: '1960s Jazz Compilation',
      description: 'Rare pressings from the golden age',
      imageUrl: '🎵',
      niche: 'Music Collector'
    }
  ],

  unboxings: [
    {
      id: '1',
      user: '@coffeeaddict',
      boxTitle: 'Artisan Coffee Discovery',
      image: '☕',
      caption: 'This Ethiopian blend is incredible! The floral notes are amazing ☕✨',
      likes: 23,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      id: '2',
      user: '@vinylvault',
      boxTitle: 'Vintage Vinyl Vault',
      image: '🎵',
      caption: 'Found a rare Miles Davis pressing! My collection is complete 🎺',
      likes: 45,
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) // 5 hours ago
    }
  ]
}