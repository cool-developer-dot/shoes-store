"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaTruck } from "react-icons/fa";
import { useState } from "react";

interface WhatsAppTrackingButtonProps {
  orderId?: string;
  email?: string;
  zipCode?: string;
  className?: string;
}

export const WhatsAppTrackingButton: React.FC<WhatsAppTrackingButtonProps> = ({ 
  orderId = "", 
  email = "", 
  zipCode = "", 
  className = "" 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleWhatsAppClick = () => {
    const message = `📦 *Order Tracking Request* 📦

🔍 *Order Tracking Details:*
${orderId ? `• *Order ID:* ${orderId}` : ""}
${email ? `• *Email:* ${email}` : ""}
${zipCode ? `• *Zip Code:* ${zipCode}` : ""}

📋 I need help tracking my order status.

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
        scale: 1.05,
        boxShadow: "0 0 30px rgba(34, 197, 94, 0.6), 0 0 60px rgba(16, 185, 129, 0.4), 0 0 90px rgba(5, 150, 105, 0.2)"
      }}
      whileTap={{ 
        scale: 0.95,
        boxShadow: "0 0 15px rgba(34, 197, 94, 0.8), 0 0 30px rgba(16, 185, 129, 0.6), 0 0 45px rgba(5, 150, 105, 0.4)"
      }}
      animate={{
        boxShadow: isHovered 
          ? "0 0 30px rgba(34, 197, 94, 0.6), 0 0 60px rgba(16, 185, 129, 0.4), 0 0 90px rgba(5, 150, 105, 0.2)"
          : "0 0 10px rgba(34, 197, 94, 0.3), 0 0 20px rgba(16, 185, 129, 0.2), 0 0 30px rgba(5, 150, 105, 0.1)"
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut"
      }}
      className={`
        relative overflow-hidden px-6 py-3 rounded-xl font-bold text-white
        bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600
        hover:from-green-500 hover:via-emerald-500 hover:to-teal-500
        transform transition-all duration-300 ease-out
        border border-transparent hover:border-green-400/50
        shadow-lg hover:shadow-2xl
        ${className}
      `}
      style={{
        background: isHovered 
          ? "linear-gradient(135deg, #22c55e, #10b981, #059669)"
          : "linear-gradient(135deg, #16a34a, #059669, #047857)"
      }}
    >
      {/* Animated background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-green-400/20 via-emerald-400/20 to-teal-400/20"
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
            ? "linear-gradient(45deg, #22c55e, #10b981, #059669, #22c55e)"
            : "linear-gradient(45deg, #16a34a, #059669, #047857, #16a34a)"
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
          <FaTruck className="text-lg" />
        </motion.div>
        <span className="text-sm md:text-base">Track via WhatsApp</span>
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
            className="absolute top-2 left-2 w-1 h-1 bg-green-400 rounded-full"
            animate={{
              y: [-10, -20, -10],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-4 right-3 w-1 h-1 bg-emerald-400 rounded-full"
            animate={{
              y: [-15, -25, -15],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div
            className="absolute bottom-3 left-4 w-1 h-1 bg-teal-400 rounded-full"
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
