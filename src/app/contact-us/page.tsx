"use client";
import { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaInstagram,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import Toast from "../../components/Toast";

export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
    isVisible: boolean;
  }>({
    message: "",
    type: "success",
    isVisible: false,
  });

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, isVisible: false }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Create WhatsApp message with form data (same format as Add to Cart)
      const message = `📧 *Contact Form Submission* 📧

👤 *Contact Details:*
• *Name:* ${form.name}
• *Email:* ${form.email}
• *Subject:* ${form.subject}

💬 *Message:*
${form.message}

📱 *Contact:* +923461521711
📸 *Instagram:* @daniyal.rai.222
        🌐 *Website:* Premium Footwear`;

      // Properly encode the message for WhatsApp URL
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/923461521711?text=${encodedMessage}`;
      
      // Open WhatsApp with pre-filled message immediately
      window.open(whatsappUrl, '_blank');
      
      // Show success message
      showToast(
        "WhatsApp opened! Your message is ready to send.",
        "success"
      );

      // Clear the form
      setForm({ name: "", email: "", subject: "", message: "" });
      setError("");
      
    } catch {
      const errorMessage = "An unexpected error occurred. Please try again.";
      setError(errorMessage);
      showToast(errorMessage, "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b] flex items-center justify-center py-8 sm:py-12 px-2 text-white font-sans">
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 bg-black/30 rounded-2xl lg:rounded-3xl shadow-2xl p-4 sm:p-6 lg:p-12 backdrop-blur-lg">
        {/* Left: Form & Headings */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-2 tracking-tight bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            We’d Love to Hear From You
          </h1>
          <p className="text-center text-lg text-gray-300 mb-8">
            Have questions, feedback, or partnership ideas? Drop us a message
            below.
          </p>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="text-red-400 text-sm text-center bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {error}
              </div>
            )}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold mb-1"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                disabled={isLoading}
                className="form-input-responsive w-full px-3 sm:px-4 py-2 rounded-lg bg-[#181f2e] border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                disabled={isLoading}
                className="form-input-responsive w-full px-3 sm:px-4 py-2 rounded-lg bg-[#181f2e] border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-semibold mb-1"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                disabled={isLoading}
                className="form-input-responsive w-full px-3 sm:px-4 py-2 rounded-lg bg-[#181f2e] border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Subject"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                disabled={isLoading}
                className="form-input-responsive w-full px-3 sm:px-4 py-2 rounded-lg bg-[#181f2e] border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400 transition resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Type your message..."
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={isLoading}
              className="btn-touch-friendly w-full py-3 rounded-lg bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 font-bold text-base sm:text-lg shadow-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Opening WhatsApp...
                </>
              ) : (
                <>
                  <FaWhatsapp className="text-lg" />
                  Send Message via WhatsApp
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Right: Contact Info & Map */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col gap-8 justify-center"
        >
          {/* Contact Info Card */}
          <div className="bg-[#181f2e] rounded-2xl shadow-xl p-6 flex flex-col gap-4 mb-4">
            <div className="flex items-center gap-3">
              <a
                href="mailto:daniyalayub049@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-red-500 hover:bg-red-400 transition-transform hover:scale-110">
                  <FaEnvelope className="text-white text-lg" />
                </span>
              </a>
              <span className="text-gray-200">daniyalayub049@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="tel:03707071615"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-blue-500 hover:bg-red-400 transition-transform hover:scale-110">
                  <FaPhoneAlt className="text-white text-lg" />
                </span>
              </a>
              <span className="text-gray-200">03707071615</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/+923461521711"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-green-500 hover:bg-green-400 transition-transform hover:scale-110">
                  <FaWhatsapp className="text-white text-lg" />
                </span>
              </a>
              <span className="text-gray-200">+923461521711</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/daniyal.rai.222"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-pink-500 hover:bg-pink-400 transition-transform hover:scale-110">
                  <FaInstagram className="text-white text-lg" />
                </span>
              </a>
              <span className="text-gray-200">@daniyal.rai.222</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54576.92726398497!2d73.107099!3d30.6506902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922b7b5efac2725%3Ad813471a8330ed7c!2sShadab%20Town%2C%20Sahiwal%2C%20Pakistan!5e0!3m2!1sen!2s!4v1690807755555!5m2!1sen!2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-yellow-500 hover:bg-blue-400 transition-transform hover:scale-110">
                  <FaMapMarkerAlt className="text-white text-lg" />
                </span>
              </a>
              <span className="text-gray-200">66 A Dubai Garden sahiwal</span>
            </div>
          </div>
          {/* Map Card */}
          <div className="rounded-2xl overflow-hidden shadow-xl bg-[#181f2e]">
            <iframe
              title="Store Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54576.92726398497!2d73.107099!3d30.6506902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922b7b5efac2725%3Ad813471a8330ed7c!2sShadab%20Town%2C%20Sahiwal%2C%20Pakistan!5e0!3m2!1sen!2s!4v1690807755555!5m2!1sen!2s"
              width="100%"
              height="220"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
