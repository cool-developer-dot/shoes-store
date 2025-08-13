"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Head from "next/head";

const sections = [
  {
    title: "Introduction",
    content:
      "Welcome to our website. By accessing or using our website, you agree to comply with and be bound by these Terms & Conditions. Please read them carefully before using our services.",
  },
  {
    title: "Use of Website",
    content:
             "You agree to use our website for lawful purposes only. You must not use our site in any way that breaches any applicable local, national, or international law or regulation.",
  },
  {
    title: "Product Information",
    content:
      "We strive to ensure that all product descriptions, images, and prices are accurate. However, we do not warrant that product details are error-free, complete, or current.",
  },
  {
    title: "Payment Terms",
    content:
      "All payments must be made in full at the time of purchase. We accept major credit cards and other payment methods as indicated on our website.",
  },
  {
    title: "Shipping & Delivery",
    content:
             "Shipping times and costs are provided at checkout. Delivery dates are estimates and may vary due to external factors. We are not liable for delays beyond our control.",
  },
  {
    title: "Return & Refund Policy",
    content:
      "Please refer to our Returns & Exchange Policy for details on returns, exchanges, and refunds. Items must meet the stated conditions to be eligible.",
  },
  {
    title: "User Responsibilities",
    content:
      "You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.",
  },
  {
    title: "Intellectual Property",
    content:
             "All content on our website, including text, graphics, logos, and images, is our property or that of our licensors and is protected by intellectual property laws.",
  },
  {
    title: "Limitation of Liability",
    content:
             "We are not liable for any indirect, incidental, or consequential damages arising from your use of the website or purchase of our products.",
  },
  {
    title: "Changes to Terms",
    content:
      "We reserve the right to update or modify these Terms & Conditions at any time. Changes will be posted on this page with an updated effective date.",
  },
  {
    title: "Governing Law",
    content:
             "These Terms & Conditions are governed by the laws of the jurisdiction in which we operate, without regard to its conflict of law provisions.",
  },
  {
    title: "Contact Us",
    content:
             "If you have any questions about these Terms & Conditions, please contact us at support@example.com or via our Contact page.",
  },
];

function SectionBlock({ title, content, delay }: { title: string; content: string; delay: number }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="mb-10"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-blue-400 mb-2">{title}</h2>
      <div className="prose prose-invert text-lg leading-relaxed text-gray-200 max-w-none">
        {content}
      </div>
    </motion.section>
  );
}

export default function TermsPage() {
  return (
    <>
      <Head>
                 <title>Terms & Conditions</title>
         <meta name="description" content="Terms & Conditions" />
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-[#181f2e] via-[#232b3b] to-[#0a0a23] flex flex-col items-center py-0 px-2 relative">
        {/* Sticky Back Button */}
        <div className="fixed top-6 right-6 z-50">
          <Link
            href="/"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold shadow-lg hover:scale-105 hover:shadow-pink-400/40 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-400"
          >
            Back to Home
          </Link>
        </div>
        {/* Hero Section */}
        <div className="w-full max-w-4xl mx-auto text-center pt-20 pb-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
          >
            Terms & Conditions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-6"
          >
                         Understand the rules before using our website
          </motion.p>
        </div>
        {/* Legal Sections */}
        <div className="w-full max-w-4xl mx-auto bg-white/10 border border-blue-400/20 rounded-2xl shadow-xl p-8 md:p-14 backdrop-blur-lg mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {sections.map((section, i) => (
              <SectionBlock key={section.title} title={section.title} content={section.content} delay={0.1 * i} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
} 