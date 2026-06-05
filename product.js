const DEFAULT_PRODUCTS = [
  {
    id: "1",
    name: "Montessori Wooden Activity Cube",
    category: "baby-kids",
    price: "₹1,299",
    description: "6-in-1 developmental toy for ages 1-3. Shapes, colors, and fine motor skills.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80",
    affiliateLink: "https://example.com/affiliate",
    featured: true,
    badge: "Bestseller"
  },
  {
    id: "2",
    name: "Cast Iron Skillet 10 inch",
    category: "kitchen",
    price: "₹2,499",
    description: "Pre-seasoned, oven-safe cast iron. Perfect for searing, baking, and frying.",
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80",
    affiliateLink: "https://example.com/affiliate",
    featured: true,
    badge: "Top Pick"
  },
  {
    id: "3",
    name: "Macramé Wall Hanging",
    category: "home-decor",
    price: "₹899",
    description: "Handcrafted bohemian wall art. Natural cotton rope, 45cm wide.",
    image: "https://images.unsplash.com/photo-1540991789773-9855cdcbcd54?w=400&q=80",
    affiliateLink: "https://example.com/affiliate",
    featured: false,
    badge: ""
  },
  {
    id: "4",
    name: "Ergonomic Office Chair",
    category: "furniture",
    price: "₹12,999",
    description: "Lumbar support mesh chair with adjustable armrests and height.",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&q=80",
    affiliateLink: "https://example.com/affiliate",
    featured: true,
    badge: "Hot Deal"
  },
  {
    id: "5",
    name: "Silk Baby Swaddle Set",
    category: "baby-kids",
    price: "₹699",
    description: "Ultra-soft organic cotton muslin. Set of 3. Hypoallergenic.",
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400&q=80",
    affiliateLink: "https://example.com/affiliate",
    featured: false,
    badge: "New"
  },
  {
    id: "6",
    name: "Ceramic Pour-Over Coffee Set",
    category: "kitchen",
    price: "₹1,849",
    description: "Handmade dripper with carafe. For the slow coffee ritual you deserve.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80",
    affiliateLink: "https://example.com/affiliate",
    featured: false,
    badge: ""
  }
];

function getProducts() {
  try {
    const stored = localStorage.getItem('nestfinds_products');
    return stored ? JSON.parse(stored) : DEFAULT_PRODUCTS;
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

function saveProducts(products) {
  localStorage.setItem('nestfinds_products', JSON.stringify(products));
}

function initProducts() {
  if (!localStorage.getItem('nestfinds_products')) {
    saveProducts(DEFAULT_PRODUCTS);
  }
}