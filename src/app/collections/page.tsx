"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const collections = [
  {
    title: "Sneakers Collection",
    desc: "Bold, innovative, and built for the street.",
    img: "/images/collections/sneakers.jpg",
    link: "/shop/sneakers",
  },
  {
    title: "Sports Collection",
    desc: "Performance-driven kicks for every athlete.",
    img: "/images/collections/sports.jpg",
    link: "/shop/sports",
  },
  {
    title: "Casual Collection",
    desc: "Effortless comfort for everyday adventures.",
    img: "/images/collections/casual.jpg",
    link: "/shop/casual",
  },
  {
    title: "Formal Collection",
    desc: "Sophisticated style for every occasion.",
    img: "/images/collections/formal.jpg",
    link: "/shop/formal",
  },
] as const;

type Collection = {
  title: string;
  desc: string;
  img: string;
  link: string;
};

function CollectionCard({ title, desc, img, link }: Collection) {
  return (
    <motion.div
      whileHover={{ scale: 1.04, boxShadow: "0 8px 32px 0 rgba(0,0,0,0.25)" }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="relative rounded-2xl overflow-hidden shadow-xl group min-h-[280px] sm:min-h-[320px] flex flex-col justify-end"
    >
      <Image
        src={img}
        alt={title}
        fill
        className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 blur-sm group-hover:blur-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
      <div className="relative z-20 p-6 sm:p-8 flex flex-col gap-3">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-xl sm:text-2xl font-extrabold text-white drop-shadow-lg"
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-gray-200 text-sm sm:text-base mb-2"
        >
          {desc}
        </motion.p>
        <Link href={link} className="btn-touch-friendly inline-block mt-2 px-4 sm:px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold shadow-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-400">
          Explore
        </Link>
      </div>
    </motion.div>
  );
}

export default function CollectionsPage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b] text-white font-sans">
      {/* Hero Section */}
      <section className="relative w-full flex flex-col items-center justify-center min-h-[50vh] py-20 px-4 text-center overflow-hidden">
        <Image
          src="/images/collections/hero.jpg"
          alt="Sneaker background"
          fill
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 blur-lg -z-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-blue-900/60 to-transparent -z-10" />
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-500 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-lg"
        >
          Step Into Your Style
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-base sm:text-lg md:text-2xl text-gray-200 mb-6 sm:mb-8"
        >
          Explore Our Collections — Built for Every Walk of Life
        </motion.p>
        <motion.a
          href="#collections"
          whileHover={{ scale: 1.08 }}
          className="btn-touch-friendly inline-block px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold text-lg sm:text-xl shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-400"
        >
          Shop Now
        </motion.a>
      </section>

      {/* Section Heading */}
      <motion.h2
        id="collections"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center mb-8 sm:mb-10 mt-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
      >
        Our Curated Picks
      </motion.h2>

      {/* Collections Grid */}
      <section className="container-responsive grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-16">
        {collections.map((col) => (
          <CollectionCard key={col.title} {...col} />
        ))}
      </section>
    </main>
  );
} 