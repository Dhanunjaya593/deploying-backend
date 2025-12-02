// backend/seedProducts.js

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product"); // make sure this path is correct

dotenv.config();

const products = [
  {
    name: "Classic White T-shirt",
    description: "Comfortable cotton T-shirt",
    price: 19.99,
    image: "https://picsum.photos/200/300?random=1",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 50,
  },
  {
    name: "Blue Denim Jeans",
    description: "Slim fit jeans for everyday wear",
    price: 49.99,
    image: "https://picsum.photos/200/300?random=2",
    category: "Men",
    sizes: ["30", "32", "34", "36"],
    stock: 30,
  },
  {
    name: "Red Hoodie",
    description: "Warm and cozy hoodie",
    price: 39.99,
    image: "https://picsum.photos/200/300?random=3",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 20,
  },
  {
    name: "Summer Dress",
    description: "Lightweight summer dress",
    price: 29.99,
    image: "https://picsum.photos/200/300?random=4",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 25,
  },
  {
    name: "Black Leather Jacket",
    description: "Stylish leather jacket",
    price: 99.99,
    image: "https://picsum.photos/200/300?random=5",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 10,
  },
  {
    name: "White Sneakers",
    description: "Comfortable everyday sneakers",
    price: 59.99,
    image: "https://picsum.photos/200/300?random=6",
    category: "Unisex",
    sizes: ["7", "8", "9", "10", "11"],
    stock: 40,
  },
  {
    name: "Black Leggings",
    description: "Stretchable leggings for workout",
    price: 24.99,
    image: "https://picsum.photos/200/300?random=7",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 35,
  },
  {
    name: "Striped Polo Shirt",
    description: "Casual polo shirt with stripes",
    price: 29.99,
    image: "https://picsum.photos/200/300?random=8",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 25,
  },
  {
    name: "Denim Skirt",
    description: "Stylish denim skirt for casual wear",
    price: 34.99,
    image: "https://picsum.photos/200/300?random=9",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 15,
  },
  {
    name: "Gray Sweatshirt",
    description: "Comfortable sweatshirt for daily wear",
    price: 27.99,
    image: "https://picsum.photos/200/300?random=10",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 30,
  },
  {
    name: "Black Dress",
    description: "Elegant black evening dress",
    price: 79.99,
    image: "https://picsum.photos/200/300?random=11",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 12,
  },
  {
    name: "Casual Shorts",
    description: "Lightweight shorts for summer",
    price: 22.99,
    image: "https://picsum.photos/200/300?random=12",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 20,
  },
  {
    name: "Floral Top",
    description: "Colorful floral top",
    price: 25.99,
    image: "https://picsum.photos/200/300?random=13",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 18,
  },
  {
    name: "Running Shoes",
    description: "Lightweight running shoes",
    price: 64.99,
    image: "https://picsum.photos/200/300?random=14",
    category: "Unisex",
    sizes: ["7", "8", "9", "10", "11"],
    stock: 22,
  },
  {
    name: "Winter Coat",
    description: "Warm winter coat for cold weather",
    price: 129.99,
    image: "https://picsum.photos/200/300?random=15",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 8,
  },
  {
    name: "Tank Top",
    description: "Casual tank top for summer",
    price: 19.99,
    image: "https://picsum.photos/200/300?random=16",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 25,
  },
  {
    name: "Cargo Pants",
    description: "Comfortable cargo pants with pockets",
    price: 49.99,
    image: "https://picsum.photos/200/300?random=17",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 20,
  },
  {
    name: "Maxi Dress",
    description: "Elegant maxi dress for parties",
    price: 89.99,
    image: "https://picsum.photos/200/300?random=18",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 10,
  },
  {
    name: "Hooded Sweatshirt",
    description: "Casual hoodie with pockets",
    price: 39.99,
    image: "https://picsum.photos/200/300?random=19",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 30,
  },
  {
    name: "Pleated Skirt",
    description: "Stylish pleated skirt",
    price: 29.99,
    image: "https://picsum.photos/200/300?random=20",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 15,
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected...");
    // Remove existing products
    await Product.deleteMany({});
    // Insert new products
    await Product.insertMany(products);
    console.log("✅ Products seeded successfully!");
    process.exit();
  })
  .catch((err) => {
    console.log("❌ MongoDB connection error:", err);
    process.exit(1);
  });
