"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Download, ArrowRight } from "lucide-react";

const policySections = [
  {
    title: "Return Window",
    content: "You have 30 days from delivery to return or exchange items.",
    icon: "🗓️",
  },
  {
    title: "Conditions for Return",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Items must be unworn, in original packaging</li>
        <li>Receipt or proof of purchase required</li>
      </ul>
    ),
    icon: "📦",
  },
  {
    title: "How to Start a Return",
    content: (
      <ol className="list-decimal pl-5 space-y-1">
        <li>Go to your order history</li>
        <li>Select the item</li>
        <li>Click “Request Return” button</li>
      </ol>
    ),
    extra: (
      <div className="mt-2 text-sm text-blue-300">
        Or email us at <a href="mailto:support@example.com" className="underline hover:text-pink-400">support@example.com</a>
      </div>
    ),
    icon: "🔄",
  },
  {
    title: "Refund Processing",
    content: "Refunds are processed within 5–7 business days after return approval",
    icon: "💸",
  },
  {
    title: "Non-Returnable Items",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Gift cards</li>
        <li>Sale items</li>
        <li>Items worn outside</li>
      </ul>
    ),
    icon: "🚫",
  },
];

function ReturnPolicySection({ title, content, icon, extra, delay = 0 }: { title: string; content: React.ReactNode; icon: string; extra?: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white/10 border border-blue-400/30 rounded-xl shadow-lg p-6 mb-6 backdrop-blur-lg hover:shadow-pink-400/30 hover:shadow-2xl transition-shadow"
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl md:text-3xl">{icon}</span>
        <h3 className="text-xl md:text-2xl font-bold text-white">{title}</h3>
      </div>
      <div className="text-gray-200 text-base">{content}</div>
      {extra}
    </motion.div>
  );
}

function StartReturnForm() {
  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white/10 border border-pink-400/30 rounded-xl shadow-lg p-6 mb-6 backdrop-blur-lg flex flex-col gap-4 max-w-md mx-auto"
      onSubmit={e => { e.preventDefault(); alert('Return request submitted!'); }}
    >
      <h4 className="text-lg font-semibold text-white mb-2">Start a Return</h4>
      <input
        type="text"
        required
        placeholder="Enter your order number"
        className="px-4 py-2 rounded-lg bg-white/20 border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-300 backdrop-blur"
      />
      <button
        type="submit"
        className="flex items-center justify-center gap-2 py-2 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-400"
      >
        <ArrowRight size={18} /> Submit Return Request
      </button>
      <div className="text-xs text-gray-400 mt-1">We&apos;ll email you next steps after verifying your order.
      </div>
    </motion.form>
  );
}

export default function ReturnsPage() {
  const instructionsRef = useRef<HTMLDivElement>(null);
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b] flex flex-col items-center py-0 px-2 relative">
      {/* Hero Section */}
      <div className="w-full max-w-screen-md mx-auto text-center pt-16 pb-8 relative">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
        >
          Returns & Exchanges
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 mb-6"
        >
          We want you to love your purchase. If not, returning is easy.
        </motion.p>
        {/* PDF Download Button */}
        <div className="flex justify-center mb-2">
          <a
            href="/returns-policy.pdf"
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/20 border border-blue-400 text-white hover:bg-pink-400/30 hover:text-pink-100 transition-colors font-medium shadow"
          >
            <Download size={18} /> Download Policy PDF
          </a>
        </div>
      </div>
      {/* Sticky Return Now Button */}
      <button
        onClick={() => instructionsRef.current?.scrollIntoView({ behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-50 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold shadow-lg hover:scale-105 hover:shadow-pink-400/40 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-400"
      >
        Return Now
      </button>
      {/* Main Content */}
      <div className="w-full max-w-screen-md mx-auto flex-1 mt-2 mb-12">
        {policySections.map((section, i) => (
          <ReturnPolicySection key={section.title} {...section} delay={0.1 * i} />
        ))}
        {/* Start a Return Form & Instructions */}
        <div ref={instructionsRef}>
          <StartReturnForm />
        </div>
        {/* Track Returns Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mb-6"
        >
          <Link href="/track-order" className="text-blue-300 hover:text-pink-400 underline font-medium">Track your return or exchange</Link>
        </motion.div>
        {/* Contact Support CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-8"
        >
          <span className="text-gray-200 text-lg">Still have questions? </span>
          <Link href="/contact-us" className="text-pink-400 hover:underline font-semibold">Contact Us</Link>
        </motion.div>
      </div>
    </div>
  );
} 