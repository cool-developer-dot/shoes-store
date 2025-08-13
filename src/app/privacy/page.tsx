"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Head from "next/head";

const sections = [
  {
    title: "Introduction",
    content:
             "Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website.",
  },
  {
    title: "Information We Collect",
    content:
      "We may collect information such as your name, email address, shipping address, payment details, and browsing activity when you interact with our site or make a purchase.",
  },
  {
    title: "How We Use Your Information",
    content:
      "Your information is used to process orders, provide customer support, improve our services, and send you updates or marketing communications (with your consent).",
  },
  {
    title: "Sharing Your Information",
    content:
      "We do not sell your personal information. We may share it with trusted partners for order fulfillment, payment processing, or legal compliance.",
  },
  {
    title: "Cookies and Tracking Technologies",
    content:
      "We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can manage cookie preferences in your browser settings.",
  },
  {
    title: "Data Security",
    content:
      "We implement industry-standard security measures to protect your data. However, no method of transmission over the Internet is 100% secure.",
  },
  {
    title: "Your Rights & Choices",
    content:
      "You have the right to access, update, or delete your personal information. You can also opt out of marketing emails at any time.",
  },
  {
    title: "Third-party Services",
    content:
      "Our website may contain links to third-party sites. We are not responsible for their privacy practices. Please review their policies before providing information.",
  },
  {
    title: "Children&apos;s Privacy",
    content:
             "We do not knowingly collect information from children under 13. If you believe a child has provided us with personal data, please contact us immediately.",
  },
  {
    title: "Updates to this Policy",
    content:
      "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.",
  },
  {
    title: "Contact Information",
    content:
             "If you have questions or concerns about this Privacy Policy, contact us at support@example.com or via our Contact page.",
  },
];

function SectionBlock({ title, content, delay }: { title: string; content: string; delay: number }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white/10 border border-blue-400/20 rounded-2xl shadow-lg p-6 md:p-8 mb-4 backdrop-blur-lg"
    >
      <h2 className="text-2xl font-semibold text-blue-400 mb-2">{title}</h2>
      <div className="prose prose-invert text-lg leading-relaxed text-gray-200 max-w-none">
        {content}
      </div>
    </motion.section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Head>
                 <title>Privacy Policy</title>
         <meta name="description" content="Read our Privacy Policy to learn how we protect your information." />
         <meta property="og:title" content="Privacy Policy" />
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b] flex flex-col items-center py-0 px-2 relative transition-colors">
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
        <div className="w-full max-w-3xl mx-auto text-center pt-20 pb-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
          >
            Privacy Policy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 mb-6"
          >
           We value your trust. Here&apos;s how we handle your information.

          </motion.p>
        </div>
        {/* Main Content Sections */}
        <div className="w-full max-w-3xl mx-auto space-y-10 mb-16">
          {sections.map((section, i) => (
            <SectionBlock key={section.title} title={section.title} content={section.content} delay={0.1 * i} />
          ))}
        </div>
        {/* Footer Link to Terms */}
        <footer className="w-full max-w-3xl mx-auto text-center pb-8">
          <span className="text-gray-300 text-base">Read our </span>
          <Link href="/terms" className="text-blue-300 hover:text-pink-400 underline font-medium">Terms & Conditions</Link>
        </footer>
      </div>
    </>
  );
} 