"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { FaSearch, FaBars, FaTimes, FaTag, FaFileAlt, FaShoePrints } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { searchItems, getSearchSuggestions, SearchItem } from "./searchData";
import AnimatedLogo from "./AnimatedLogo";

const navLinks = [
  { name: "Home", href: "/" },
  {
    name: "Shop",
    dropdown: [
      { name: "Sneakers", href: "/shop/sneakers" },
      { name: "Sports", href: "/shop/sports" },
      { name: "Casual", href: "/shop/casual" },
      { name: "Formal", href: "/shop/formal" },
    ],
  },
  { name: "Collections", href: "/collections" },
  { name: "About Us", href: "/about-us" },
  { name: "Contact", href: "/contact-us" },
  {
    name: "Customer Service",
    dropdown: [
      { name: "FAQ", href: "/faq" },
      { name: "Order Tracking", href: "/track-order" },
      { name: "Terms", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy" },
    ],
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [customerServiceOpen, setCustomerServiceOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchItem[]>([]);
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [searchOpen]);

  // Optimized search functionality with debouncing
  const debouncedSearch = useCallback(
    (query: string) => {
      if (query.trim()) {
        const results = searchItems(query);
        const suggestions = getSearchSuggestions(query);
        setSearchResults(results);
        setSearchSuggestions(suggestions);
        setShowSuggestions(true);
      } else {
        setSearchResults([]);
        setSearchSuggestions([]);
        setShowSuggestions(false);
      }
    },
    []
  );

  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [searchQuery, debouncedSearch]);

  const handleSearch = (item: SearchItem) => {
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
    setSearchSuggestions([]);
    setShowSuggestions(false);
    router.push(item.url);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    const results = searchItems(suggestion);
    setSearchResults(results);
    setShowSuggestions(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-black via-gray-900 to-blue-900 shadow-lg">
      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl mx-4 bg-gradient-to-br from-gray-900/90 to-blue-900/80 rounded-2xl shadow-2xl p-6 flex flex-col border border-blue-700"
            onClick={e => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="relative mb-4">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search for anything: products, pages, categories..."
                className="w-full px-5 py-4 rounded-xl bg-gray-800/80 text-white text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 shadow-inner pr-12"
                aria-label="Search"
              />
              <button
                className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400 hover:text-blue-400 text-xl focus:outline-none"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <FaTimes />
              </button>
            </div>

            {/* Search Results */}
            {searchQuery.trim() && (
              <div className="max-h-96 overflow-y-auto">
                {/* Suggestions */}
                {showSuggestions && searchSuggestions.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-300 mb-2">Suggestions</h3>
                    <div className="flex flex-wrap gap-2">
                      {searchSuggestions.slice(0, 6).map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="px-3 py-1 bg-blue-600/20 border border-blue-400/30 rounded-full text-blue-300 text-sm hover:bg-blue-600/40 transition-all duration-200"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Results */}
                {searchResults.length > 0 ? (
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-gray-300 mb-2">
                      Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                    </h3>
                    {searchResults.slice(0, 8).map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => handleSearch(item)}
                        className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-all duration-200 border border-white/10 hover:border-blue-400/30"
                      >
                        <div className="flex-shrink-0">
                          {item.type === 'product' && <FaShoePrints className="text-blue-400 text-lg" />}
                          {item.type === 'page' && <FaFileAlt className="text-green-400 text-lg" />}
                          {item.type === 'category' && <FaTag className="text-purple-400 text-lg" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-white font-semibold truncate">{item.title}</h4>
                          <p className="text-gray-400 text-sm truncate">{item.description}</p>
                          {item.category && (
                            <span className="inline-block px-2 py-1 bg-blue-600/20 text-blue-300 text-xs rounded-full mt-1">
                              {item.category}
                            </span>
                          )}
                          {item.price && (
                            <span className="inline-block px-2 py-1 bg-green-600/20 text-green-300 text-xs rounded-full mt-1 ml-2">
                              {item.price}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                    {searchResults.length > 8 && (
                      <p className="text-gray-400 text-sm text-center py-2">
                        Showing first 8 results. Refine your search for more specific results.
                      </p>
                    )}
                  </div>
                ) : searchQuery.trim() && (
                  <div className="text-center py-8">
                    <p className="text-gray-400 text-lg">No results found for &quot;{searchQuery}&quot;</p>
                    <p className="text-gray-500 text-sm mt-2">Try searching for different keywords</p>
                  </div>
                )}
              </div>
            )}

            {/* Search Tips */}
            {!searchQuery.trim() && (
              <div className="text-center py-8">
                <h3 className="text-white font-semibold mb-4">Search Tips</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-400">
                  <div>
                    <h4 className="text-blue-400 font-medium mb-2">Products</h4>
                    <p>Search by name, category, or features</p>
                    <p className="text-xs mt-1">e.g., &quot;running&quot;, &quot;formal&quot;, &quot;comfort&quot;</p>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-medium mb-2">Pages</h4>
                    <p>Find information pages and categories</p>
                    <p className="text-xs mt-1">e.g., &quot;about&quot;, &quot;contact&quot;, &quot;sports&quot;</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      <div className="container-responsive">
        <div className="flex items-center justify-between h-16 md:h-20 min-w-0">
          {/* Brand */}
          <div className="flex-shrink-0 flex items-center">
            <AnimatedLogo />
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex lg:items-center lg:space-x-6 xl:space-x-8 ml-8 xl:ml-16 flex-nowrap">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.name}
                  className="relative group"
                  tabIndex={0}
                  onMouseEnter={() => {
                    if (link.name === "Shop") {
                      setShopOpen(true);
                      setCustomerServiceOpen(false);
                    } else if (link.name === "Customer Service") {
                      setCustomerServiceOpen(true);
                      setShopOpen(false);
                    }
                  }}
                  onMouseLeave={() => {
                    if (link.name === "Shop") {
                      setShopOpen(false);
                    } else if (link.name === "Customer Service") {
                      setCustomerServiceOpen(false);
                    }
                  }}
                  onFocus={() => {
                    if (link.name === "Shop") {
                      setShopOpen(true);
                      setCustomerServiceOpen(false);
                    } else if (link.name === "Customer Service") {
                      setCustomerServiceOpen(true);
                      setShopOpen(false);
                    }
                  }}
                  onBlur={() => {
                    if (link.name === "Shop") {
                      setShopOpen(false);
                    } else if (link.name === "Customer Service") {
                      setCustomerServiceOpen(false);
                    }
                  }}
                >
                  <button
                    className="px-3 py-2 text-white font-semibold focus:outline-none flex items-center transition relative group whitespace-nowrap"
                    aria-haspopup="true"
                    aria-expanded={link.name === "Shop" ? shopOpen : customerServiceOpen}
                  >
                    {link.name}
                    <svg className="ml-1 w-3 h-3 text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.293l3.71-3.06a.75.75 0 1 1 .96 1.15l-4.25 3.5a.75.75 0 0 1-.96 0l-4.25-3.5a.75.75 0 0 1 .02-1.06z"/></svg>
                    <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-blue-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  </button>
                  {/* Dropdown */}
                  <div
                    className={`absolute left-0 mt-2 w-40 bg-gray-900 rounded-lg shadow-lg py-2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto transition-all duration-300 ease-in-out ${
                      (link.name === "Shop" && shopOpen) || (link.name === "Customer Service" && customerServiceOpen) 
                        ? 'opacity-100 pointer-events-auto' 
                        : ''
                    }`}
                    role="menu"
                    aria-label={`${link.name} submenu`}
                  >
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2 text-gray-100 hover:bg-blue-700 hover:text-white transition-colors duration-200 focus:bg-blue-700 focus:text-white"
                        role="menuitem"
                        tabIndex={0}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-3 py-2 text-white font-semibold relative group transition whitespace-nowrap"
                >
                  {link.name}
                  <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-blue-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </Link>
              )
            )}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-3 md:space-x-4">
            <button 
              aria-label="Search" 
              className="btn-touch-friendly text-gray-300 hover:text-blue-400 transition text-lg md:text-xl focus:outline-none rounded-lg hover:bg-gray-800/50" 
              onClick={() => setSearchOpen(true)}
            >
              <FaSearch />
            </button>
            {/* Hamburger */}
            <button
              className="lg:hidden btn-touch-friendly text-gray-300 hover:text-blue-400 transition text-xl md:text-2xl focus:outline-none rounded-lg hover:bg-gray-800/50"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <FaBars />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 bg-black bg-opacity-60 mobile-nav-overlay transition-opacity duration-300 ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
      />
      <aside
        className={`fixed top-0 right-0 h-full w-80 sm:w-96 bg-gray-900 shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
        aria-label="Mobile menu"
        tabIndex={-1}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <AnimatedLogo />
          <button
            aria-label="Close menu"
            className="btn-touch-friendly text-gray-300 hover:text-blue-400 text-2xl focus:outline-none rounded-lg hover:bg-gray-800/50"
            onClick={() => setMobileOpen(false)}
          >
            <FaTimes />
          </button>
        </div>
        <nav className="flex flex-col mt-4 space-y-1 px-6 pb-6 overflow-y-auto">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.name} className="group">
                <button
                  className="w-full flex items-center justify-between px-3 py-3 text-gray-100 font-semibold focus:outline-none group-hover:text-blue-400 transition rounded-lg hover:bg-gray-800/50"
                  aria-haspopup="true"
                  aria-expanded={link.name === "Shop" ? shopOpen : customerServiceOpen}
                  onClick={() => {
                    if (link.name === "Shop") {
                      setShopOpen((open) => !open);
                      setCustomerServiceOpen(false);
                    } else if (link.name === "Customer Service") {
                      setCustomerServiceOpen((open) => !open);
                      setShopOpen(false);
                    }
                  }}
                >
                  {link.name}
                  <svg className="ml-1 w-3 h-3 text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.293l3.71-3.06a.75.75 0 1 1 .96 1.15l-4.25 3.5a.75.75 0 0 1-.96 0l-4.25-3.5a.75.75 0 0 1 .02-1.06z"/></svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    (link.name === "Shop" && shopOpen) || (link.name === "Customer Service" && customerServiceOpen) 
                      ? "max-h-40 opacity-100" 
                      : "max-h-0 opacity-0"
                  }`}
                  role="menu"
                  aria-label={`${link.name} submenu`}
                >
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block px-6 py-3 text-gray-100 hover:bg-blue-700 hover:text-white transition-colors duration-200 focus:bg-blue-700 focus:text-white rounded-lg mx-2"
                      role="menuitem"
                      tabIndex={0}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className="px-3 py-3 text-gray-100 font-semibold relative group transition rounded-lg hover:bg-gray-800/50"
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-blue-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </Link>
            )
          )}
        </nav>
        <div className="flex items-center justify-center space-x-6 px-6 mt-8 pt-6 border-t border-gray-800">
          <button 
            aria-label="Search" 
            className="btn-touch-friendly text-gray-300 hover:text-blue-400 transition text-xl focus:outline-none rounded-lg hover:bg-gray-800/50 px-4 py-2"
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen(true);
            }}
          >
            <FaSearch />
          </button>
        </div>
      </aside>
      {/* Add animation for fadeIn */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.98) translateY(-10px) translateZ(0); }
          to { opacity: 1; transform: scale(1) translateY(0) translateZ(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s cubic-bezier(0.4,0,0.2,1);
          will-change: transform, opacity;
        }
      `}</style>
    </nav>
  );
} 