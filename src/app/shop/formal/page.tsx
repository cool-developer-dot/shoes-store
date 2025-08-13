"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "../../../components/ProductCard";


const formal = [
  {
    name: "Elite Oxford",
    desc: "Classic closed-lace design for business and events.",
    price: "Rs. 5,999",
    img: "/images/formal/ox.jpg",
    category: "formal",
  },
  {
    name: "Urban Derby",
    desc: "Open-laced comfort with a smart look.",
    price: "Rs. 5,499",
    img: "/images/formal/br.jpg",
    category: "formal",
  },
  {
    name: "Executive Brogue",
    desc: "Elegant perforations for a traditional touch.",
    price: "Rs. 6,499",
    img: "/images/formal/eb.jpeg",
    category: "formal",
  },
  {
    name: "Double Monk Strap",
    desc: "Bold buckles meet refined leather.",
    price: "Rs. 7,299",
    img: "/images/formal/ds.jpeg",
    category: "formal",
  },
  {
    name: "Tassel Loafer",
    desc: "Slip-on style with a formal flair.",
    price: "Rs. 4,999",
    img: "/images/formal/tl.jpeg",
    category: "formal",
  },
  {
    name: "Premier Cap-Toe",
    desc: "Stitched toe finish for a sharp profile.",
    price: "Rs. 6,299",
    img: "/images/formal/cp.jpeg",
    category: "formal",
  },
  {
    name: "Prestige Wholecut",
    desc: "Seamless elegance in one-piece leather.",
    price: "Rs. 8,499",
    img: "/images/formal/pw.jpeg",
    category: "formal",
  },
  {
    name: "Tuxedo Shine",
    desc: "Glossy patent shoes for formal nights.",
    price: "Rs. 7,999",
    img: "/images/formal/tx.jpeg",
    category: "formal",
  },
  {
    name: "Heritage Peshawari",
    desc: "Traditional leather chappal, dressed up.",
    price: "Rs. 3,499",
    img: "/images/formal/p.jpeg",
    category: "formal",
  },
  {
    name: "Kaptaan Chappal",
    desc: "Iconic look with modern comfort.",
    price: "Rs. 4,199",
    img: "/images/formal/g.jpeg",
    category: "formal",
  },
  {
    name: "Royal Kolhapuri",
    desc: "Polished heritage for formal wear.",
    price: "Rs. 3,799",
    img: "/images/formal/y.jpeg",
    category: "formal",
  },
  {
    name: "Classic Khussa",
    desc: "Traditional elegance with modern polish.",
    price: "Rs. 3,299",
    img: "/images/formal/kh.jpeg",
    category: "formal",
  },
];


const sizes = ["7", "8", "9", "10", "11", "12"];
const prices = ["<3000", "3000-5000", "5000-10000"];

export default function FormalPage() {
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");

  // Function to extract numeric price from price string
  const getNumericPrice = (priceStr: string) => {
    return parseInt(priceStr.replace(/[^\d]/g, ''));
  };

  // Function to filter products based on selected filters
  const getFilteredProducts = () => {
    let filtered = [...formal];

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
          Explore Our Formal Collection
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


