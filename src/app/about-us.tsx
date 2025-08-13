"use client";
import { Settings, Shield, ChevronRight, Target } from "lucide-react";

const team = [
  { name: "Muhammad Daniyal Ayub", role: "Founder & CEO", img: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Muhammad Haziq", role: "Head of Design", img: "https://randomuser.me/api/portraits/men/45.jpg" },
];

export default function AboutUs() {
  return (
    <main className="bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b] min-h-screen w-full text-white font-sans overflow-x-hidden">
      <div className="container-responsive">
      {/* Hero Section */}
      <section className="w-full flex flex-col items-center justify-center py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-black/80 to-gray-900/80 -z-10 animate-gradient-x" />
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 animate-fadeInUp">About <span className="text-blue-400">Us</span></h1>
        <p className="text-lg sm:text-xl md:text-2xl font-medium text-gray-300 mb-6 sm:mb-8 animate-fadeInUp delay-100">Built for Performance. Designed for Style.</p>
        
        <div className="w-64 sm:w-80 md:w-96 h-40 sm:h-48 md:h-56 bg-gradient-to-br from-blue-800 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-blue-900">
          <div className="text-6xl sm:text-7xl md:text-8xl text-white opacity-80">👟</div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center py-12 sm:py-16 px-4 animate-fadeInUp">
        <div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-blue-300">Our Mission</h2>
        <p className="text-base sm:text-lg text-gray-200 mb-4">
            We believe every man deserves footwear that matches his ambition. We craft premium shoes that seamlessly blend cutting-edge performance technology with bold, masculine design. Our mission is to empower men to stride confidently through every challenge, whether conquering the boardroom, crushing a workout, or exploring new horizons.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="bg-blue-900/80 p-6 sm:p-8 rounded-full shadow-lg flex items-center justify-center">
            <Target className="text-4xl sm:text-5xl md:text-6xl text-blue-400" />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="w-full py-12 sm:py-16 px-4 bg-gradient-to-r from-[#101624] via-[#181f2e] to-[#232b3b] animate-fadeInUp">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-blue-300">Our Story</h2>
          <p className="text-base sm:text-lg text-gray-200 mb-4">Born from a relentless pursuit of excellence, we were founded by athletes and creators who refused to compromise. We saw a gap—shoes that looked good but couldn&apos;t keep up, or performed well but lacked style. We set out to build a collection where grit meets innovation, and every step is a testament to performance and design. Today, we stand for men who demand more: shoes that work as hard as they do, and look even better.</p>
        </div>
      </section>

      {/* Why Choose Us? */}
      <section className="max-w-6xl mx-auto py-12 sm:py-16 px-4 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 animate-fadeInUp">
        <div className="bg-[#181f2e] rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col items-center hover:scale-105 transition-transform">
          <Settings className="text-4xl sm:text-5xl text-blue-400 mb-4" />
          <h3 className="text-lg sm:text-xl font-bold mb-2">Engineered Comfort</h3>
          <p className="text-gray-300 text-center text-sm sm:text-base">Advanced materials and ergonomic design for all-day support and energy.</p>
        </div>
        <div className="bg-[#181f2e] rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col items-center hover:scale-105 transition-transform">
          <Shield className="text-4xl sm:text-5xl text-blue-400 mb-4" />
          <h3 className="text-lg sm:text-xl font-bold mb-2">Masculine Edge</h3>
          <p className="text-gray-300 text-center text-sm sm:text-base">Bold lines, strong silhouettes, and a look that commands respect—on the street or in the gym.</p>
        </div>
        <div className="bg-[#181f2e] rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col items-center hover:scale-105 transition-transform">
          <ChevronRight className="text-4xl sm:text-5xl text-blue-400 mb-4" />
          <h3 className="text-lg sm:text-xl font-bold mb-2">Future-Driven Design</h3>
          <p className="text-gray-300 text-center text-sm sm:text-base">Innovative tech and style, built for the next generation of movers and makers.</p>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-4xl mx-auto py-12 sm:py-16 px-4 animate-fadeInUp">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-blue-300 text-center">Core Values</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
          <li className="bg-[#181f2e] rounded-xl py-4 sm:py-6 px-2 font-bold text-base sm:text-lg text-blue-400 shadow-lg animate-bounceIn">Precision</li>
          <li className="bg-[#181f2e] rounded-xl py-4 sm:py-6 px-2 font-bold text-base sm:text-lg text-blue-400 shadow-lg animate-bounceIn delay-100">Boldness</li>
          <li className="bg-[#181f2e] rounded-xl py-4 sm:py-6 px-2 font-bold text-base sm:text-lg text-blue-400 shadow-lg animate-bounceIn delay-200">Resilience</li>
          <li className="bg-[#181f2e] rounded-xl py-4 sm:py-6 px-2 font-bold text-base sm:text-lg text-blue-400 shadow-lg animate-bounceIn delay-300">Progress</li>
        </ul>
      </section>

      {/* Meet the Team */}
      <section className="max-w-6xl mx-auto py-12 sm:py-16 px-4 animate-fadeInUp">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-blue-300 text-center">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
                      {team.map((member) => (
              <div key={member.name} className="bg-[#181f2e] rounded-2xl shadow-xl p-4 sm:p-6 flex flex-col items-center hover:scale-105 transition-transform">
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-blue-800 rounded-full mb-3 sm:mb-4 flex items-center justify-center text-white font-bold text-lg sm:text-xl">
                  {member.name.charAt(0)}
                </div>
                <h4 className="font-bold text-base sm:text-lg mb-1 text-white text-center">{member.name}</h4>
                <p className="text-blue-400 font-medium text-sm sm:text-base text-center">{member.role}</p>
              </div>
            ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="w-full flex justify-center py-8 sm:py-12 animate-fadeInUp">
        <a href="/collections" className="btn-touch-friendly inline-block px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 hover:bg-blue-400 text-white font-bold text-lg sm:text-xl rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-400 animate-bounceIn">Explore Our Collection</a>
      </section>

      {/* Animations */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s cubic-bezier(0.4,0,0.2,1);
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.8); }
          60% { opacity: 1; transform: scale(1.1); }
          80% { transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-bounceIn {
          animation: bounceIn 1s cubic-bezier(0.68,-0.55,0.27,1.55);
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 8s ease-in-out infinite;
        }
      `}</style>
      </div>
    </main>
  );
}