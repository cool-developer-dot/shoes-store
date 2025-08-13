"use client";

import "./logo-animate.css";
import AboutUs from "./about-us";
import CollectionsPage from "./collections/page";
import CasualPage from "./shop/casual/page";
import FormalPage from "./shop/formal/page";
import SneakersPage from "./shop/sneakers/page";
import SportsPage from "./shop/sports/page";
import ContactPage from "./contact-us/page";

export default function Home() {
  return (
    <>
      <header
        style={{
          width: "100vw",
          height: "100vh",
          backgroundImage: 'url("/images/1.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="relative hero-responsive"
      >
        {/* Hero Content */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4">
              Welcome to <span className="text-blue-400">Premium Footwear</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8">
              Discover the perfect blend of style and comfort
            </p>
            <a 
              href="#collections" 
              className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </header>
      <div>
        <AboutUs/>
        <CollectionsPage/>
        <CasualPage/>
        <FormalPage/>
        <SneakersPage/>
        <SportsPage/>
        <ContactPage/>
      </div>
    </>
  );
}
