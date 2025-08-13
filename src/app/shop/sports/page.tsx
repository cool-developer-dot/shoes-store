"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "../../../components/ProductCard";

const sports = [
  {
    name: "Pro Runner X",
    desc: "Designed for speed, comfort, and durability.",
    price: "Rs. 5,499",
    img: "/images/sports/s.jpeg",
    category: "sports",
  },
  {
    name: "Trail Master",
    desc: "Built for rough trails and off-road stability.",
    price: "Rs. 5,999",
    img: "/images/sports/t.jpeg",
    category: "sports",
  },
  {
    name: "PowerFlex",
    desc: "Flexible sole with high grip for training sessions.",
    price: "Rs. 4,799",
    img: "/images/sports/pf.jpeg",
    category: "sports",
  },
  {
    name: "Core Sprint",
    desc: "Lightweight runners for daily jogs.",
    price: "Rs. 3,899",
    img: "/images/sports/ci.jpeg",
    category: "sports",
  },
  {
    name: "Enduro Max",
    desc: "Engineered for long-distance running.",
    price: "Rs. 6,199",
    img: "/images/sports/xz.jpeg",
    category: "sports",
  },
  {
    name: "GripZone",
    desc: "All-court shoes with advanced grip tech.",
    price: "Rs. 4,999",
    img: "/images/sports/d.jpeg",
    category: "sports",
  },
  {
    name: "AirStride",
    desc: "Mesh body with air cushion soles.",
    price: "Rs. 5,299",
    img: "/images/sports/tn.jpeg",
    category: "sports",
  },
  {
    name: "Xtreme Court",
    desc: "Stability and comfort for indoor sports.",
    price: "Rs. 4,399",
    img: "/images/sports/xt.jpeg",
    category: "sports",
  },
  {
    name: "Bounce Pro",
    desc: "High-impact sole perfect for cardio and HIIT.",
    price: "Rs. 4,899",
    img: "/images/sports/pv.jpeg",
    category: "sports",
  },
  {
    name: "AthletiQ Trainer",
    desc: "Cross-training shoes with superior support.",
    price: "Rs. 5,099",
    img: "/images/sports/tu.jpeg",
    category: "sports",
  },
  {
    name: "Velocity Boost",
    desc: "Streamlined shoes for runners and sprinters.",
    price: "Rs. 6,499",
    img: "/images/sports/v.jpeg",
    category: "sports",
  },
  {
    name: "HydroGrip",
    desc: "Ideal for wet conditions and water sports.",
    price: "Rs. 3,799",
    img: "/images/sports/h.jpeg",
    category: "sports",
  },
];


const sizes = ["7", "8", "9", "10", "11", "12"];
const prices = ["<3000", "3000-5000", "5000-10000"];

export default function SportsPage() {
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");

  // Function to extract numeric price from price string
  const getNumericPrice = (priceStr: string) => {
    return parseInt(priceStr.replace(/[^\d]/g, ''));
  };

  // Function to filter products based on selected filters
  const getFilteredProducts = () => {
    let filtered = [...sports];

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
          Explore Our Sports Collection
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



