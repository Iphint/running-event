/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Tentang", href: "/about" },
    { name: "Jadwal", href: "/schedule" },
    { name: "Rute", href: "/route" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <nav className="relative z-50 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
      {/* Logo */}
      <div className="text-2xl font-bold font-poppins italic tracking-tighter text-white">
        <a href="/" className="flex items-center">
          RUN<span className="text-orange-500">EVENT</span>
        </a>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="hover:text-orange-500 transition-colors duration-300 relative group"
          >
            {item.name}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
          </a>
        ))}
      </div>

      {/* Desktop Login Button */}
      <a
        href="/login"
        className="hidden md:block px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all border border-white/10 hover:border-orange-500/30"
      >
        Login
      </a>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden text-zinc-300 hover:text-white focus:outline-none z-50"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
      >
        {isMenuOpen ? (
          <X size={24} className="text-orange-500" />
        ) : (
          <Menu size={24} />
        )}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Mobile Menu */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
              className="fixed right-0 top-0 h-full w-4/5 max-w-xs bg-zinc-900 border-l border-white/10 z-50 flex flex-col md:hidden"
            >
              {/* Close Button */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="text-xl font-bold font-poppins text-white">
                  Menu
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="text-zinc-400 hover:text-white"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col flex-1 p-6">
                <div className="space-y-4">
                  {navItems.map((item) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * navItems.indexOf(item) }}
                      className="text-lg font-medium text-zinc-300 hover:text-orange-500 py-3 px-4 rounded-lg hover:bg-orange-500/10 transition-colors flex items-center gap-3"
                    >
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                      {item.name}
                    </motion.a>
                  ))}

                  {/* Login Button (Mobile) */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="pt-6 mt-4 border-t border-white/10"
                  >
                    <a
                      href="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full block text-center px-4 py-3 bg-linear-to-r from-orange-600 to-red-600 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-orange-500/20 transition-all"
                    >
                      Login
                    </a>
                  </motion.div>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Header;
