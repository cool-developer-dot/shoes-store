"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { WhatsAppCartButton } from "./WhatsAppCartButton";

interface Product {
  name: string;
  desc: string;
  price: string;
  img: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {

  return (
    <motion.div
      whileHover={{ 
        scale: 1.02, 
        boxShadow: "0 12px 40px 0 rgba(0,0,0,0.2)",
        y: -5
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.3, 
        delay: Math.min(index * 0.05, 0.3),
        ease: "easeOut"
      }}
      style={{ willChange: "transform, opacity" }}
      className="bg-white rounded-xl shadow-lg p-2 sm:p-3 flex flex-col items-center text-center border border-gray-100 relative hover:border-blue-200 transition-all duration-300 card-responsive"
    >
      <div className="relative w-full flex justify-center rounded-lg p-2">
        <motion.div
          whileHover={{ 
            scale: 1.1,
            transition: { duration: 0.2, ease: "easeOut" }
          }}
          className="w-full h-24 sm:h-28 md:h-32 flex items-center justify-center"
          style={{ willChange: "transform" }}
        >
          <Image 
            src={product.img} 
            alt={product.name} 
            width={200}
            height={128}
            className="w-full h-full object-contain transition-all duration-300 ease-out"
            style={{
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            priority={index < 4}
            loading={index < 4 ? "eager" : "lazy"}
            sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
            quality={85}
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
          />
        </motion.div>
      </div>
      <h2 className="font-bold text-sm sm:text-base md:text-lg mb-1 text-gray-900 mt-2 line-clamp-2">{product.name}</h2>
      <p className="text-gray-500 text-xs sm:text-sm mb-2 line-clamp-2">{product.desc}</p>
      <span className="text-pink-500 font-bold text-base sm:text-lg md:text-xl mb-3">{product.price}</span>
      
      {/* Beautiful 3D Neon Add to Cart Button */}
      <div className="w-full mt-2">
        <WhatsAppCartButton product={product} className="w-full" />
      </div>
    </motion.div>
  );
}; 