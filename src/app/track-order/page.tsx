"use client";
import { motion } from "framer-motion";
import { WhatsAppTrackingButton } from "../../components/WhatsAppTrackingButton";

export default function TrackOrderPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b] flex flex-col items-center justify-center py-0 px-2">
      {/* Hero Section */}
      <div className="w-full max-w-2xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6"
        >
          Track Your Order
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 mb-8"
        >
          Get instant order updates via WhatsApp
        </motion.p>
        
        {/* WhatsApp Tracking Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="bg-white/10 border border-blue-400/30 rounded-2xl shadow-xl p-8 backdrop-blur-lg max-w-md mx-auto">
            <h3 className="text-xl font-bold text-white mb-4 text-center">
              📦 Order Tracking Support
            </h3>
            <p className="text-gray-300 text-center mb-6">
              Click the button below to contact our support team via WhatsApp for order tracking assistance.
            </p>
            <WhatsAppTrackingButton 
              className="w-full text-lg py-4"
            />
          </div>
          
          <div className="text-center space-y-4">
            <p className="text-gray-400 text-sm">
              Our support team will help you track your order status and provide real-time updates.
            </p>
            <div className="flex items-center justify-center gap-2 text-green-400">
              <span className="text-sm">📱 Available 24/7</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
} 