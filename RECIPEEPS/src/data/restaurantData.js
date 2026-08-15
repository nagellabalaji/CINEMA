// Dataset for BALAJI RESTAURANT 5 STAR HOTEL

export const MENU_CATEGORIES = [
  { id: 'all', label: 'Full Menu' },
  { id: 'specials', label: "Balaji 5 Star Specials 👑" },
  { id: 'starters', label: 'Starters & Starters' },
  { id: 'mains-nonveg', label: 'Royal Non-Veg Mains' },
  { id: 'mains-veg', label: 'Authentic Veg Mains' },
  { id: 'desserts', label: 'Traditional Desserts' },
  { id: 'drinks', label: 'Royal Beverages & Drinks' },
];

export const DISHES = [
  {
    id: 'dish-1',
    name: 'Balaji Royal Special Thali Feast',
    category: 'specials',
    price: 850,
    rating: 4.98,
    reviewsCount: 240,
    prepTime: '25 min',
    calories: '780 kcal',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85',
    isSpecial: true,
    isPopular: true,
    dietary: ['5 Star Special', 'Chef Recommended'],
    ingredients: ['Basmati Saffron Rice', 'Paneer Butter Masala', 'Butter Naan', 'Dal Makhani', 'Gulab Jamun'],
    description: 'Our crown jewel 5-star family thali with saffron basmati, rich creamy paneer, smoked dal, fresh garlic naan, and homemade dessert.',
    winePairing: 'Fresh Mango Lassi or Royal Spice Mocktail',
    chefNotes: 'Prepared using secret family spice blend passed down through generations.'
  },
  {
    id: 'dish-2',
    name: 'Crispy Saffron Paneer Tikka',
    category: 'starters',
    price: 420,
    rating: 4.92,
    reviewsCount: 180,
    prepTime: '15 min',
    calories: '340 kcal',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1000&q=85',
    isSpecial: true,
    isPopular: true,
    dietary: ['Vegetarian', 'Tandoori Special'],
    ingredients: ['Fresh Cottage Cheese', 'Hung Curd Marinade', 'Kashmiri Red Chili', 'Mint Chutney'],
    description: 'Clay-oven tandoor roasted fresh cottage cheese marinated in aromatic saffron yoghurt and charcoal spices.',
    winePairing: 'Cooling Mint Cucumber Chaas',
    chefNotes: 'Roasted over traditional charcoal clay pot for authentic smoky crunch.'
  },
  {
    id: 'dish-3',
    name: 'Hyderabadi Dum Biryani Imperial',
    category: 'mains-nonveg',
    price: 680,
    rating: 4.96,
    reviewsCount: 310,
    prepTime: '30 min',
    calories: '690 kcal',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=85',
    isSpecial: true,
    isPopular: true,
    dietary: ['5 Star Favorite'],
    ingredients: ['Aged Long Grain Basmati', 'Tender Marinated Meat', 'Caramelized Onions', 'Star Anise', 'Saffron Milk'],
    description: 'Authentic slow-cooked dum biryani sealed with hand-rolled dough, layered with caramelized onions and saffron.',
    winePairing: 'Spiced Pomegranate Cooler',
    chefNotes: 'Slow-simmered over low coals to lock in rich succulent aromas.'
  },
  {
    id: 'dish-4',
    name: 'Dal Makhani Velvet Royale',
    category: 'mains-veg',
    price: 390,
    rating: 4.94,
    reviewsCount: 195,
    prepTime: '20 min',
    calories: '510 kcal',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=85',
    isSpecial: false,
    isPopular: true,
    dietary: ['Vegetarian', 'Gluten-Free'],
    ingredients: ['Whole Black Lentils', 'Cultured Butter', 'Fresh Cream', 'Kasuri Methi'],
    description: 'Overnight slow-cooked black lentils simmered on copper pot with butter, vine-ripened tomatoes, and fenugreek.',
    winePairing: 'Hot Garlic Butter Naan',
    chefNotes: 'Simmered continuously for 24 hours for velvet texture.'
  },
  {
    id: 'dish-5',
    name: 'Butter Chicken Grand Legacy',
    category: 'mains-nonveg',
    price: 580,
    rating: 4.95,
    reviewsCount: 280,
    prepTime: '22 min',
    calories: '640 kcal',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1000&q=85',
    isSpecial: true,
    isPopular: true,
    dietary: ['Chef Special'],
    ingredients: ['Tandoori Chicken Morsels', 'Velvet Tomato Gravy', 'Cashew Cream', 'Honey Dust'],
    description: 'Juicy tandoori grilled chicken folded into a silky tomato-cashew butter sauce with delicate fenugreek touch.',
    winePairing: 'Flaky Stuffed Paratha',
    chefNotes: 'Finished with a touch of wild forest honey.'
  },
  {
    id: 'dish-6',
    name: 'Saffron Pistachio Kulfi & Gulab Jamun',
    category: 'desserts',
    price: 280,
    rating: 4.99,
    reviewsCount: 220,
    prepTime: '10 min',
    calories: '390 kcal',
    image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=1000&q=85',
    isSpecial: true,
    isPopular: true,
    dietary: ['Vegetarian'],
    ingredients: ['Condensed Milk Kulfi', 'Rose Cardamom Syrup', 'Pistachio Flakes', 'Silver Leaf'],
    description: 'Homemade rich condensed milk kulfi paired with warm rose-infused gulab jamuns and pistachio dust.',
    winePairing: 'Warm Cardamom Masala Chai',
    chefNotes: 'Hand-churned daily in traditional clay pots.'
  }
];

export const TIMELINE_EVENTS = [
  {
    year: '2010',
    title: 'Balaji Restaurant Founded',
    description: 'Master Chef Balaji opened the first kitchen with a vision for authentic 5-star royal dining.'
  },
  {
    year: '2015',
    title: '5 Star Hotel Certification',
    description: 'Certified 5-Star Hotel Dining distinction for exceptional hospitality and authentic rich recipes.'
  },
  {
    year: '2020',
    title: 'Grand Palace Expansion',
    description: 'Expanded to seat over 400+ guests in luxury royal dining halls with private family suites.'
  },
  {
    year: '2026',
    title: 'Modern Heritage Culinary Era',
    description: 'Celebrating 15+ years of 5-star hotel dining excellence with live interactive menus and VIP booking.'
  }
];

export const CHEFS = [
  {
    id: 'chef-1',
    name: 'Chef Balaji',
    title: 'Executive Founder & Master Chef',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=85',
    experience: '20+ Years Experience',
    accolades: 'Master Chef & 5-Star Culinary Director',
    signatureDish: 'Balaji Royal Special Thali Feast',
    bio: 'Dedicated to preserving ancestral recipes and bringing families together around 5-star royal feasts.'
  },
  {
    id: 'chef-2',
    name: 'Chef Priya Balaji',
    title: 'Master Pastry & Dessert Specialist',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=85',
    experience: '15+ Years Experience',
    accolades: 'Best Traditional Dessert Creator',
    signatureDish: 'Saffron Pistachio Kulfi',
    bio: 'Master of hand-churned kulfis, rose cardamoms, and authentic festive sweet delicacies.'
  },
  {
    id: 'chef-3',
    name: 'Master Sommelier Vikram',
    title: 'Grand Beverage & Mocktail Curator',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85',
    experience: '14+ Years Experience',
    accolades: 'Mixology & Spice Infusion Master',
    signatureDish: 'Royal Spice & Mango Elixir',
    bio: 'Crafts handcrafted cooling chaas, saffron thandai, and exotic tropical fruit elixirs.'
  }
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'The Sharma Family',
    role: 'Loyal Guests',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=85',
    rating: 5,
    quote: "Balaji Restaurant 5 Star Hotel is our top choice. The Royal Thali and Dum Biryani are unbelievable!",
    date: 'August 2026'
  },
  {
    id: 'rev-2',
    name: 'Ananya & Rajiv',
    role: 'Food Critics',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85',
    rating: 5,
    quote: "Pure authentic 5-star warmth, rich charcoal flavors, and amazing service. 10/10 recommendation.",
    date: 'July 2026'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: '5 Star Royal Dining Hall',
    category: 'Ambiance',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
    beforeImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 'gal-2',
    title: 'Balaji Royal Thali Presentation',
    category: 'Dishes',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
    beforeImage: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 'gal-3',
    title: 'Private VIP Lounge Suite',
    category: 'Private Dining',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85'
  }
];

export const TABLES_LAYOUT = [
  { id: 'T-01', name: '5 Star Garden Table #1', area: 'Garden Lounge', capacity: 4, view: 'Fountain View', status: 'Available' },
  { id: 'T-02', name: '5 Star Garden Table #2', area: 'Garden Lounge', capacity: 6, view: 'Fountain View', status: 'Available' },
  { id: 'T-03', name: 'Royal Velvet Booth #1', area: 'Main Dining Hall', capacity: 8, view: 'Chandelier Center', status: 'Available' },
  { id: 'T-04', name: 'Balaji VIP Imperial Suite', area: 'Private Dining', capacity: 12, view: 'Private Terrace', status: 'Available' }
];

export const STATS = [
  { label: 'Happy Guests Served', count: '100K+', prefix: '👨‍👩‍👧‍👦' },
  { label: '5-Star Hotel Rating', count: '5★', prefix: '🏆' },
  { label: 'Authentic Dishes', count: '120+', prefix: '🍲' },
  { label: 'Guest Delight Score', count: '99.8%', prefix: '⭐' }
];
