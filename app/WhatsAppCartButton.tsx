"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaShoppingCart } from "react-icons/fa";
import { useState } from "react";

interface Product {
  name: string;
  desc: string;
  price: string;
  img: string;
  category: string;
}

interface WhatsAppCartButtonProps {
  product: Product;
  className?: string;
}

export const WhatsAppCartButton: React.FC<WhatsAppCartButtonProps> = ({ 
  product, 
  className = "" 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleWhatsAppClick = () => {
    const message = `🛍️ *Product Inquiry* 🛍️

👟 *Product Details:*
• *Name:* ${product.name}
• *Category:* ${product.category}
• *Price:* ${product.price}
• *Description:* ${product.desc}

🛒 I'm interested in purchasing this product!

📱 *Contact:* +923461521711
📸 *Instagram:* @daniyal.rai.222
        🌐 *Website:* Premium Footwear`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/923461521711?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.button
      onClick={handleWhatsAppClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 0 20px rgba(59, 130, 246, 0.6), 0 0 40px rgba(147, 51, 234, 0.4)"
      }}
      whileTap={{ 
        scale: 0.98,
        boxShadow: "0 0 15px rgba(59, 130, 246, 0.8), 0 0 30px rgba(147, 51, 234, 0.6)"
      }}
      animate={{
        boxShadow: isHovered 
          ? "0 0 20px rgba(59, 130, 246, 0.6), 0 0 40px rgba(147, 51, 234, 0.4)"
          : "0 0 10px rgba(59, 130, 246, 0.3), 0 0 20px rgba(147, 51, 234, 0.2)"
      }}
      transition={{
        duration: 0.2,
        ease: "easeInOut"
      }}
      className={`
        relative overflow-hidden px-6 py-3 rounded-xl font-bold text-white
        bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600
        hover:from-blue-500 hover:via-purple-500 hover:to-pink-500
        transform transition-all duration-300 ease-out
        border border-transparent hover:border-blue-400/50
        shadow-lg hover:shadow-2xl
        ${className}
      `}
      style={{
        background: isHovered 
          ? "linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)"
          : "linear-gradient(135deg, #1d4ed8, #7c3aed, #db2777)"
      }}
    >
      {/* Animated background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20"
        animate={{
          opacity: isHovered ? 1 : 0.5,
          scale: isHovered ? 1.1 : 1
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Neon border effect */}
      <motion.div
        className="absolute inset-0 rounded-xl"
        style={{
          background: isHovered 
            ? "linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6)"
            : "linear-gradient(45deg, #1d4ed8, #7c3aed, #db2777, #1d4ed8)"
        }}
        animate={{
          backgroundPosition: isHovered ? "200% 200%" : "0% 0%"
        }}
        transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
      />
      
      {/* Content */}
      <div className="relative z-10 flex items-center justify-center gap-2">
        <motion.div
          animate={{ 
            rotate: isHovered ? 360 : 0,
            scale: isHovered ? 1.2 : 1
          }}
          transition={{ duration: 0.5 }}
        >
          <FaShoppingCart className="text-lg" />
        </motion.div>
        <span className="text-sm md:text-base">Add to Cart</span>
        <motion.div
          animate={{ 
            scale: isHovered ? 1.2 : 1,
            x: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.3 }}
        >
          <FaWhatsapp className="text-lg text-green-400" />
        </motion.div>
      </div>
      
      {/* Click ripple effect */}
      {isPressed && (
        <motion.div
          className="absolute inset-0 bg-white/20 rounded-xl"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.6 }}
        />
      )}
      
      {/* Floating particles effect */}
      {isHovered && (
        <>
          <motion.div
            className="absolute top-2 left-2 w-1 h-1 bg-blue-400 rounded-full"
            animate={{
              y: [-10, -20, -10],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-4 right-3 w-1 h-1 bg-purple-400 rounded-full"
            animate={{
              y: [-15, -25, -15],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div
            className="absolute bottom-3 left-4 w-1 h-1 bg-pink-400 rounded-full"
            animate={{
              y: [10, 20, 10],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
        </>
      )}
    </motion.button>
  );
};
