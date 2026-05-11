export const categories = [
  { name: 'Handcrafted Toys', icon: '🧸', count: 42, gradient: 'from-amber-200 to-orange-300' },
  { name: 'Handmade Accessories', icon: '📿', count: 68, gradient: 'from-pink-200 to-rose-300' },
  { name: 'Gift Items', icon: '🎁', count: 53, gradient: 'from-violet-200 to-fuchsia-300' },
  { name: 'Ethnic Wear', icon: '🥻', count: 74, gradient: 'from-emerald-200 to-teal-300' },
  { name: 'Fashion Garments', icon: '👗', count: 81, gradient: 'from-sky-200 to-indigo-300' },
  { name: 'Custom Gift Collections', icon: '✨', count: 29, gradient: 'from-yellow-200 to-red-200' }
]

export const products = [
  {
    id: 'toy-elephant', name: 'Patchwork Elephant Toy', category: 'Handcrafted Toys', price: 1299, oldPrice: 1699, rating: 4.9, reviews: 128, stock: 18, tag: 'Best Seller',
    images: ['https://images.unsplash.com/photo-1563901935883-cb61f5d49be4?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=900&q=80'],
    description: 'A soft cotton elephant stitched by local artisans with child-safe filling and heirloom-quality finishing.'
  },
  {
    id: 'kundan-earrings', name: 'Rose Kundan Earrings', category: 'Handmade Accessories', price: 899, oldPrice: 1199, rating: 4.8, reviews: 94, stock: 25, tag: 'New Arrival',
    images: ['https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80'],
    description: 'Lightweight festive earrings with hand-set stones, perfect for weddings, gifting, and boutique styling.'
  },
  {
    id: 'gift-hamper', name: 'Custom Festive Gift Hamper', category: 'Custom Gift Collections', price: 2499, oldPrice: 3199, rating: 4.9, reviews: 176, stock: 12, tag: 'Limited',
    images: ['https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&w=900&q=80'],
    description: 'Curated handmade candles, artisanal accessories, note cards, and premium wrap for personal or corporate gifting.'
  },
  {
    id: 'kurta-set', name: 'Pastel Block-Print Kurta Set', category: 'Ethnic Wear', price: 3299, oldPrice: 4299, rating: 4.7, reviews: 212, stock: 34, tag: 'Trending',
    images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80'],
    description: 'Breathable cotton kurta set with artisanal block print, palazzo pants, and soft dupatta.'
  },
  {
    id: 'boho-dress', name: 'Boho Hand-Embroidered Dress', category: 'Fashion Garments', price: 2799, oldPrice: 3599, rating: 4.6, reviews: 87, stock: 21, tag: 'New Arrival',
    images: ['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'],
    description: 'Flowy contemporary dress with hand embroidery and a flattering silhouette for day-to-evening wear.'
  },
  {
    id: 'terracotta-planter', name: 'Terracotta Gift Planter', category: 'Gift Items', price: 699, oldPrice: 999, rating: 4.8, reviews: 64, stock: 43, tag: 'Eco Pick',
    images: ['https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80','https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80'],
    description: 'Hand-painted terracotta planter wrapped as a thoughtful desk, housewarming, or return gift.'
  }
]

export const testimonials = [
  { name: 'Ananya R.', text: 'The gift hamper looked premium and personal. Delivery updates on WhatsApp were so smooth!', rating: 5 },
  { name: 'Meera S.', text: 'Beautiful ethnic wear and the fabric quality feels truly boutique.', rating: 5 },
  { name: 'Rohan P.', text: 'Ordered custom toys for a birthday return gift. Every piece felt handmade with love.', rating: 5 }
]

export const orders = [
  { id: 'HC-1024', customer: 'Ananya Rao', product: 'Custom Festive Gift Hamper', amount: 2499, status: 'Packed', payment: 'Paid', date: '2026-05-09' },
  { id: 'HC-1025', customer: 'Meera Shah', product: 'Pastel Block-Print Kurta Set', amount: 3299, status: 'Shipped', payment: 'Paid', date: '2026-05-10' },
  { id: 'HC-1026', customer: 'Rohan Patel', product: 'Patchwork Elephant Toy', amount: 1299, status: 'Processing', payment: 'Pending', date: '2026-05-11' }
]

export const campaigns = [
  { channel: 'WhatsApp', leads: 284, conversion: '18.4%', spend: 4200, revenue: 38900 },
  { channel: 'Instagram', leads: 412, conversion: '12.8%', spend: 8600, revenue: 61400 },
  { channel: 'Facebook', leads: 176, conversion: '9.6%', spend: 5100, revenue: 22300 },
  { channel: 'Email', leads: 335, conversion: '14.1%', spend: 1900, revenue: 35100 }
]
