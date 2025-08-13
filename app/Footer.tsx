"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useState } from "react";
import AnimatedLogo from "./AnimatedLogo";

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/daniyal.rai.222", label: "Instagram" },
  { icon: FaWhatsapp, href: "https://wa.me/923461521711", label: "WhatsApp" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop/sneakers" },
  { name: "Collections", href: "/collections" },
  { name: "Contact", href: "/contact-us" },
];

const supportLinks = [
  { name: "FAQ", href: "/faq" },
  { name: "Order Tracking", href: "/track-order" },
  { name: "Terms", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="w-full bg-gradient-to-br from-black via-[#181f2e] to-[#232b3b] text-gray-200 pt-12 pb-4 px-4 shadow-2xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="container-responsive grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6"
      >
        {/* Socials */}
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <AnimatedLogo />
          <span className="text-sm text-gray-400 mb-2">Reinventing the way you walk.</span>
          <div className="flex gap-4 mt-2">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, boxShadow: "0 0 8px #a78bfa" }}
                className="rounded-full p-2 bg-[#181f2e] hover:bg-blue-900 transition-colors shadow-md"
                aria-label={label}
              >
                <Icon className="w-5 h-5 text-blue-400" />
              </motion.a>
            ))}
          </div>
        </div>
        {/* Navigation Links */}
        <div>
          <h3 className="font-bold text-lg mb-3 text-blue-400">Explore</h3>
          <ul className="space-y-2">
            {navLinks.map(link => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-pink-400 transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Support Links */}
        <div>
          <h3 className="font-bold text-lg mb-3 text-blue-400">Customer Service</h3>
          <ul className="space-y-2">
            {supportLinks.map(link => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-pink-400 transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Newsletter Signup */}
        <div>
          <h3 className="font-bold text-lg mb-3 text-blue-400">Stay in the Loop</h3>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              className="px-4 py-2 rounded-lg bg-[#232b3b] border border-blue-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 8px #a78bfa" }}
              type="submit"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold shadow-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-400"
            >
              {subscribed ? "Subscribed!" : "Subscribe"}
            </motion.button>
          </form>
        </div>
      </motion.div>
      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-blue-900 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
        <span>© 2025 All rights reserved.</span>
      </div>
    </footer>
  );
} 