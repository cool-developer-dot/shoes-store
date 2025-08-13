"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "How long does delivery take?",
    answer: "Delivery typically takes 3–5 business days.",
  },
  {
    question: "Can I return my shoes?",
    answer: "Yes! We offer free 30-day returns.",
  },
  {
    question: "How can I track my order?",
    answer: "After placing an order, you’ll receive a tracking link via email.",
  },
  {
    question: "Are your shoes true to size?",
    answer: "Yes, all our shoes follow standard US sizing.",
  },
];

function FAQItem({ q, a, open, onClick }: { q: string; a: string; open: boolean; onClick: () => void }) {
  return (
    <motion.div
      layout
      className="bg-white/10 border border-blue-400/40 rounded-xl shadow-lg mb-4 overflow-hidden backdrop-blur-lg"
      whileHover={{ boxShadow: "0 0 16px #a78bfa" }}
      transition={{ duration: 0.2 }}
    >
      <button
        className="w-full flex items-center justify-between px-6 py-4 text-left focus:outline-none focus:ring-2 focus:ring-blue-400/60 group"
        onClick={onClick}
        aria-expanded={open}
      >
        <span className="text-lg font-semibold text-white group-hover:text-pink-400 transition-colors">{q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="ml-4 text-blue-300 group-hover:text-pink-400"
        >
          <ChevronDown size={24} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { height: "auto", opacity: 1 },
              collapsed: { height: 0, opacity: 0 },
            }}
            transition={{ duration: 0.3, ease: [0.4, 0.2, 0.2, 1] }}
            className="px-6 overflow-hidden"
          >
            <div className="py-3 text-gray-200 text-base">{a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function FAQList({ faqs, search }: { faqs: typeof FAQS; search: string }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const filtered = faqs.filter(faq =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      {filtered.length === 0 && (
        <div className="text-center text-gray-400 py-8">No questions found.</div>
      )}
      {filtered.map((faq, i) => (
        <FAQItem
          key={faq.question}
          q={faq.question}
          a={faq.answer}
          open={openIdx === i}
          onClick={() => setOpenIdx(openIdx === i ? null : i)}
        />
      ))}
    </div>
  );
}

export default function FAQPage() {
  const [search, setSearch] = useState("");
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b] flex flex-col items-center py-0 px-2">
      {/* Hero Section */}
      <div className="w-full max-w-screen-md mx-auto text-center pt-16 pb-8">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
        >
          Frequently Asked Questions
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 mb-6"
        >
          Need help? We’ve got answers.
        </motion.p>
        {/* Search Input */}
        <div className="flex justify-center mb-4">
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full max-w-xs px-4 py-2 rounded-lg bg-white/20 border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-300 backdrop-blur"
          />
        </div>
      </div>
      {/* FAQ List */}
      <div className="w-full max-w-screen-md mx-auto flex-1">
        <FAQList faqs={FAQS} search={search} />
      </div>
    </div>
  );
} 