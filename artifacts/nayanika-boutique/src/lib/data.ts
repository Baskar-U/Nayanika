export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  category: string;
  description: string;
  fabric: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "saree-1",
    name: "Kanjivaram Silk Saree",
    price: 24999,
    rating: 4.9,
    category: "Sarees",
    description: "Pure Kanjivaram silk saree with traditional gold zari border. A timeless heirloom piece for weddings and special occasions.",
    fabric: "Pure Kanjivaram Silk",
    image: "/images/saree-kanjivaram.png"
  },
  {
    id: "saree-2",
    name: "Banarasi Georgette Saree",
    price: 18499,
    rating: 4.8,
    category: "Sarees",
    description: "Lightweight georgette saree featuring intricate brocade work. Perfect blend of comfort and royal elegance.",
    fabric: "Georgette",
    image: "/images/saree-banarasi.png"
  },
  {
    id: "saree-3",
    name: "Chanderi Cotton Saree",
    price: 8999,
    rating: 4.7,
    category: "Sarees",
    description: "Handwoven Chanderi saree accented with a delicate silver border. Minimalist and breathable.",
    fabric: "Chanderi Cotton",
    image: "/images/saree-chanderi.png"
  },
  {
    id: "saree-4",
    name: "Pure Tussar Silk Saree",
    price: 15999,
    rating: 4.8,
    category: "Sarees",
    description: "Natural tussar silk saree adorned with classic kalamkari prints. Earthy and sophisticated.",
    fabric: "Tussar Silk",
    image: "/images/saree-tussar.png"
  },
  {
    id: "blouse-1",
    name: "Embroidered Mirror Work Blouse",
    price: 4999,
    rating: 4.9,
    category: "Designer Blouses",
    description: "Stunning hand-mirror embroidery on a classic cut. Elevates any simple saree.",
    fabric: "Cotton Silk",
    image: "/images/blouse-mirror.png"
  },
  {
    id: "blouse-2",
    name: "Raw Silk Backless Blouse",
    price: 3499,
    rating: 4.7,
    category: "Designer Blouses",
    description: "A bold deep back design tailored in rich raw silk. Custom fitting available.",
    fabric: "Raw Silk",
    image: "/images/blouse-rawsilk.png"
  },
  {
    id: "blouse-3",
    name: "Velvet Bridal Blouse",
    price: 6999,
    rating: 5.0,
    category: "Designer Blouses",
    description: "Luxurious velvet blouse featuring heavy stone and pearl embellishments. A bridal essential.",
    fabric: "Premium Velvet",
    image: "/images/blouse-velvet.png"
  },
  {
    id: "party-1",
    name: "Lehenga Choli Set",
    price: 34999,
    rating: 4.9,
    category: "Party Wear",
    description: "Designer lehenga choli set with dazzling sequin work. Steal the spotlight at any reception.",
    fabric: "Net & Georgette",
    image: "/images/party-lehenga.png"
  },
  {
    id: "party-2",
    name: "Anarkali Suit",
    price: 12999,
    rating: 4.8,
    category: "Party Wear",
    description: "Floor-length Anarkali suit with delicate floral prints. Flowy, feminine, and graceful.",
    fabric: "Chiffon",
    image: "/images/party-anarkali.png"
  },
  {
    id: "party-3",
    name: "Palazzo Kurta Set",
    price: 9999,
    rating: 4.7,
    category: "Party Wear",
    description: "Contemporary embroidered palazzo set. Perfect for festive gatherings and intimate celebrations.",
    fabric: "Silk Blend",
    image: "/images/party-palazzo.png"
  },
  {
    id: "bridal-1",
    name: "Royal Bridal Lehenga",
    price: 89999,
    rating: 5.0,
    category: "Bridal Wear",
    description: "Custom bridal lehenga featuring authentic zardozi handwork. A masterpiece for your special day.",
    fabric: "Raw Silk",
    image: "/images/bridal-lehenga.png"
  },
  {
    id: "bridal-2",
    name: "Bridal Saree Collection",
    price: 45999,
    rating: 5.0,
    category: "Bridal Wear",
    description: "Heavy Kanchi silk saree with an extravagant gold border. Traditional opulence.",
    fabric: "Kanchipuram Silk",
    image: "/images/bridal-saree.png"
  },
  {
    id: "bridal-3",
    name: "Wedding Suit Set",
    price: 29999,
    rating: 4.9,
    category: "Bridal Wear",
    description: "Heavily embroidered suit set for wedding festivities. Elegant and regal.",
    fabric: "Crepe Silk",
    image: "/images/bridal-suit.png"
  },
  {
    id: "ethnic-1",
    name: "Kurti Pant Set",
    price: 5999,
    rating: 4.7,
    category: "Ethnic Wear",
    description: "Comfortable block print cotton kurti with matching pants. Everyday elegance.",
    fabric: "Pure Cotton",
    image: "/images/ethnic-kurti.png"
  },
  {
    id: "ethnic-2",
    name: "Sharara Set",
    price: 14999,
    rating: 4.8,
    category: "Ethnic Wear",
    description: "Flowing georgette sharara set detailed with fine embroidery. Joyful and chic.",
    fabric: "Georgette",
    image: "/images/ethnic-sharara.png"
  },
  {
    id: "ethnic-3",
    name: "Patiala Suit",
    price: 7999,
    rating: 4.7,
    category: "Ethnic Wear",
    description: "Classic Patiala suit featuring traditional Phulkari embroidery. Vibrant and festive.",
    fabric: "Cotton Silk",
    image: "/images/ethnic-kurti.png" // Fallback to kurti image
  }
];

export const testimonials = [
  {
    id: 1,
    quote: "Nayanika created my bridal lehenga and it was absolutely breathtaking. Every stitch was perfection!",
    author: "Priya Sharma, Mumbai"
  },
  {
    id: 2,
    quote: "I've never felt more beautiful in an outfit. The quality is outstanding and the team is so caring.",
    author: "Ananya Reddy, Bangalore"
  },
  {
    id: 3,
    quote: "My saree collection from Nayanika always draws compliments. Truly magical designs!",
    author: "Sunita Patel, Delhi"
  },
  {
    id: 4,
    quote: "The custom blouse they made for my wedding fitted like a dream. Worth every penny.",
    author: "Kavya Nair, Chennai"
  },
  {
    id: 5,
    quote: "Premium quality, elegant designs, and wonderful customer service. My go-to boutique!",
    author: "Meera Joshi, Pune"
  }
];

export const galleryImages = [
  "/images/gallery-1.png",
  "/images/gallery-2.png",
  "/images/gallery-3.png",
  "/images/saree-kanjivaram.png",
  "/images/bridal-lehenga.png",
  "/images/blouse-velvet.png",
  "/images/party-lehenga.png",
  "/images/saree-banarasi.png"
];
