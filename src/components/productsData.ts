// src/components/productsData.tsx

export interface Product {
  slug: string;
  name: string;
  categories?: string[];
  price: number;
  priceDisplay: string;
  image: string;
  sizes?: string[];       // optional sizes
  whatsapp?: string;      // optional WhatsApp link
  isFeatured?: boolean;   // optional featured flag
}

const placeholderImage = "/placeholder.png";

const products: Product[] = [
  {
    slug: "daddy-tshirt",
    name: "Daddy T-Shirt",
    categories: ["Daddy's Finds", "Clothing"],
    price: 1200,
    priceDisplay: "Rs. 1200",
    image: "/baby1.jpg",
    sizes: ["S", "M", "L", "XL"],           // optional sizes added
    whatsapp: "https://wa.me/923119327162?text=I want to order Daddy T-shirt",
    isFeatured: true,
  },
  {
    slug: "mens-wallet",
    name: "Men's Wallet",
    categories: ["Daddy's Finds", "Accessories"],
    price: 1500,
    priceDisplay: "Rs. 1500",
    image: placeholderImage,
    whatsapp: "https://wa.me/923119327162?text=I want to order Men's Wallet",
    isFeatured: false,
  },
  {
    slug: "mommy-mug",
    name: "Mommy's Mug",
    categories: ["Women's Picks", "Kitchen Magic"],
    price: 299,
    priceDisplay: "₹299",
    image: "/bg.jpg",
    whatsapp: "https://wa.me/923119327162?text=I want to order Mommy's Mug",
    isFeatured: false,
  },
  {
    slug: "handmade-bracelet",
    name: "Handmade Bracelet",
    categories: ["Crafty Corner", "Accessories"],
    price: 700,
    priceDisplay: "Rs. 700",
    image: placeholderImage,
    whatsapp: "https://wa.me/923119327162?text=I want to order Handmade Bracelet",
    isFeatured: false,
  },

  // ✅ Women's Picks items
  {
    slug: "stylish-handbag",
    name: "Stylish Handbag",
    categories: ["Women's Picks"],
    price: 2200,
    priceDisplay: "Rs. 2200",
    image: "/images/women1.png",
  
    whatsapp: "https://wa.me/923119327162?text=I want to order Stylish Handbag",
    isFeatured: true,
  },
  {
    slug: "elegant-scarf",
    name: "Elegant Scarf",
    categories: ["Women's Picks"],
    price: 900,
    priceDisplay: "Rs. 900",
    image: "/images/women2.png",
    sizes: ["One Size"],
    whatsapp: "https://wa.me/923119327162?text=I want to order Elegant Scarf",
    isFeatured: false,
  },
  {
    slug: "fashion-sunglasses",
    name: "Fashion Sunglasses",
    categories: ["Women's Picks"],
    price: 1500,
    priceDisplay: "Rs. 1500",
    image: "/images/women3.png",
    sizes: ["One Size"],
    whatsapp: "https://wa.me/923119327162?text=I want to order Fashion Sunglasses",
    isFeatured: false,
  },
  {
    slug: "statement-necklace",
    name: "Statement Necklace",
    categories: ["Women's Picks"],
    price: 1800,
    priceDisplay: "Rs. 1800",
    image: "/images/women4.png",
    sizes: ["One Size"],
    whatsapp: "https://wa.me/923119327162?text=I want to order Statement Necklace",
    isFeatured: true,
  },
  {
  slug: "kids-toy-set",
  name: "Kids Toy Set",
  categories: ["Kids Treasures"],
  price: 1200,
  priceDisplay: "Rs. 1200",
  image: "/images/kids1.png",
  sizes: ["One Size"],
  whatsapp: "https://wa.me/923119327162?text=I want to order Kids Toy Set",
  isFeatured: true,
},
{
  slug: "kids-backpack",
  name: "Kids Backpack",
  categories: ["Kids Treasures"],
  price: 900,
  priceDisplay: "Rs. 900",
  image: "/images/kids2.png",
  sizes: ["One Size"],
  whatsapp: "https://wa.me/923119327162?text=I want to order Kids Backpack",
  isFeatured: false,
},

];

export default products;
