"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "../../../components/ProductCard";

const sneakers = [
  {
    name: "StreetVibe",
    desc: "Urban-style sneakers for all-day comfort.",
    price: "Rs. 4,999",
    img: "/images/sneakers/q.jpeg",
    category: "sneakers",
  },
  {
    name: "Nova Walk",
    desc: "Minimalist design meets street functionality.",
    price: "Rs. 5,499",
    img: "/images/sneakers/w.jpeg",
    category: "sneakers",
  },
  {
    name: "HypeFlex",
    desc: "Bold colors and breathable upper for the hype generation.",
    price: "Rs. 6,199",
    img: "/images/sneakers/hp.jpeg",
    category: "sneakers",
  },
  {
    name: "Retro Rush",
    desc: "Old-school vibe with a modern twist.",
    price: "Rs. 5,299",
    img: "/images/sneakers/tp.jpeg",
    category: "sneakers",
  },
  {
    name: "ZenStep",
    desc: "Neutral tones and cozy soles for easy living.",
    price: "Rs. 4,699",
    img: "/images/sneakers/zs.jpeg",
    category: "sneakers",
  },
  {
    name: "BlazeLo",
    desc: "Low-cut silhouette with sleek finish.",
    price: "Rs. 5,999",
    img: "/images/sneakers/bl.jpeg",
    category: "sneakers",
  },
  {
    name: "VoltEdge",
    desc: "Energized design with neon highlights.",
    price: "Rs. 6,499",
    img: "/images/sneakers/vy.jpeg",
    category: "sneakers",
  },
  {
    name: "MonoShift",
    desc: "All-black sneaker that pairs with everything.",
    price: "Rs. 4,799",
    img: "/images/sneakers/h.jpeg",
    category: "sneakers",
  },
  {
    name: "CraftCore",
    desc: "Premium materials with hand-crafted detail.",
    price: "Rs. 7,199",
    img: "/images/sneakers/cv.jpeg",
    category: "sneakers",
  },
  {
    name: "EchoLite",
    desc: "Feather-light and silent step tech.",
    price: "Rs. 5,799",
    img: "/images/sneakers/ei.jpeg",
    category: "sneakers",
  },
  {
    name: "CityCruze",
    desc: "Everyday wear with ultimate traction.",
    price: "Rs. 5,099",
    img: "/images/sneakers/s.png",
    category: "sneakers",
  },
  {
    name: "FusionDrop",
    desc: "A fusion of color, comfort, and cool.",
    price: "Rs. 6,299",
    img: "/images/sneakers/fs.jpeg",
    category: "sneakers",
  },
];


const sizes = ["7", "8", "9", "10", "11", "12"];
const prices = ["<3000", "3000-5000", "5000-10000"];

export default function SneakersPage() {
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");

  // Function to extract numeric price from price string
  const getNumericPrice = (priceStr: string) => {
    return parseInt(priceStr.replace(/[^\d]/g, ''));
  };

  // Function to filter products based on selected filters
  const getFilteredProducts = () => {
    let filtered = [...sneakers];

    // Filter by price
    if (price) {
      filtered = filtered.filter(product => {
        const productPrice = getNumericPrice(product.price);
        switch (price) {
          case "<3000":
            return productPrice < 3000;
          case "3000-5000":
            return productPrice >= 3000 && productPrice <= 5000;
          case "5000-10000":
            return productPrice > 5000 && productPrice <= 10000;
          default:
            return true;
        }
      });
    }



    // Filter by size (if implemented)
    if (size) {
      // For now, we'll skip size filtering as it's not in the product data
      // You can add size data to products if needed
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b] text-white font-sans pt-20 pb-10 px-2">
      <div className="container-responsive">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6 sm:mb-8 text-center bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Explore Our Sneaker Collection
        </motion.h1>
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center mb-8 sm:mb-10"
        >
          <select value={size} onChange={e => setSize(e.target.value)} className="form-input-responsive bg-[#181f2e] text-white px-3 sm:px-4 py-2 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Size</option>
            {sizes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <select value={price} onChange={e => setPrice(e.target.value)} className="form-input-responsive bg-[#181f2e] text-white px-3 sm:px-4 py-2 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Price</option>
            {prices.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </motion.div>
        {/* Product Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.05 } },
          }}
          className="grid-responsive"
          style={{ willChange: "transform" }}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((shoe, idx) => (
              <ProductCard key={shoe.name} product={shoe} index={idx} />
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-gray-400 text-lg">No products found matching your filters.</p>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
} 



