"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "../../../components/ProductCard";

const casual = [
  {
    name: "Street Runner",
    desc: "Lightweight sneakers for everyday wear.",
    price: "Rs. 3,499",
    img: "/images/casual/p.jpeg",
    category: "casual",
  },
  {
    name: "Urban Walk",
    desc: "Perfect blend of comfort and street style.",
    price: "Rs. 3,999",
    img: "/images/casual/o.jpeg",
    category: "casual",
  },
  {
    name: "Canvas Chill",
    desc: "Casual canvas shoes for relaxed days.",
    price: "Rs. 2,899",
    img: "/images/casual/i.jpeg",
    category: "casual",
  },
  {
    name: "SlipOn Ease",
    desc: "Hassle-free slip-ons with padded comfort.",
    price: "Rs. 3,199",
    img: "/images/casual/u.jpeg",
    category: "casual",
  },
  {
    name: "Desert Trek",
    desc: "Stylish suede desert boots for a casual edge.",
    price: "Rs. 4,299",
    img: "/images/casual/y.jpeg",
    category: "casual",
  },
  {
    name: "Lounge Loafers",
    desc: "Relaxed loafers for laid-back outings.",
    price: "Rs. 3,799",
    img: "/images/casual/t.jpeg",
    category: "casual",
  },
  {
    name: "Everyday Runner",
    desc: "Breathable joggers built for comfort.",
    price: "Rs. 3,599",
    img: "/images/casual/r.jpeg",
    category: "casual",
  },
  {
    name: "FlexKnit",
    desc: "Stretch-knit shoes that move with you.",
    price: "Rs. 4,499",
    img: "/images/casual/e.jpeg",
    category: "casual",
  },
  {
    name: "Traveler Sandals",
    desc: "Open-toe comfort for outdoor adventures.",
    price: "Rs. 2,499",
    img: "/images/casual/w.jpeg",
    category: "casual",
  },
  {
    name: "Chappal Beat",
    desc: "Daily wear chappal with firm grip and cushion.",
    price: "Rs. 1,999",
    img: "/images/casual/q.jpeg",
    category: "casual",
  },
  {
    name: "Active Mule",
    desc: "Backless comfort for quick errands.",
    price: "Rs. 2,899",
    img: "/images/casual/l.jpeg",
    category: "casual",
  },
  {
    name: "Easy Slides",
    desc: "Soft foam slides for lounging or casual steps.",
    price: "Rs. 1,499",
    img: "/images/casual/k.jpeg",
    category: "casual",
  },
];

const sizes = ["7", "8", "9", "10", "11", "12"];
const prices = ["<3000", "3000-5000", "5000-10000"];

export default function CasualPage() {
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");

  // Function to extract numeric price from price string
  const getNumericPrice = (priceStr: string) => {
    return parseInt(priceStr.replace(/[^\d]/g, ''));
  };

  // Function to filter products based on selected filters
  const getFilteredProducts = () => {
    let filtered = [...casual];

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
          Explore Our Casual Collection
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