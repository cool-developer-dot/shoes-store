"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function AnimatedLogo() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      {/* Animated Tick Logo */}
      <motion.div
        className="relative"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="relative w-12 h-12 rounded-lg shadow-lg overflow-hidden"
          animate={{
            boxShadow: [
              "0 0 20px rgba(59, 130, 246, 0.5)",
              "0 0 30px rgba(147, 51, 234, 0.7)",
              "0 0 20px rgba(59, 130, 246, 0.5)"
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Image
            src="/images/2.png"
            alt="Logo"
            width={48}
            height={48}
            className="w-full h-full object-contain"
            priority
            quality={90}
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
          />
        </motion.div>
        
        {/* Floating particles around the logo */}
        <motion.div
          className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full"
          animate={{
            y: [-5, 5, -5],
            opacity: [0.5, 1, 0.5],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-purple-400 rounded-full"
          animate={{
            y: [5, -5, 5],
            opacity: [0.5, 1, 0.5],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
        <motion.div
          className="absolute top-1/2 -right-2 w-1 h-1 bg-pink-400 rounded-full"
          animate={{
            x: [-3, 3, -3],
            opacity: [0.5, 1, 0.5],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </motion.div>

      {/* Animated Text */}
      <motion.div
        className="flex flex-col"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.span
          className="text-xl font-extrabold tracking-tight text-white select-none"
          style={{ letterSpacing: '0.04em' }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
                     Premium
           <motion.span
             className="text-blue-400"
             animate={{
               textShadow: [
                 "0 0 5px rgba(59, 130, 246, 0.5)",
                 "0 0 10px rgba(59, 130, 246, 0.8)",
                 "0 0 5px rgba(59, 130, 246, 0.5)"
               ]
             }}
             transition={{
               duration: 2,
               repeat: Infinity,
               ease: "easeInOut"
             }}
           >
             Footwear
           </motion.span>
        </motion.span>
        
        {/* Subtitle */}
        <motion.span
          className="text-xs text-gray-400 -mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Premium Footwear
        </motion.span>
      </motion.div>

      {/* Hover effect line */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
        style={{ originX: 0 }}
      />
    </Link>
  );
}
