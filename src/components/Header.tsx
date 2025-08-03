import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${(isScrolled || isMenuOpen) ? 'bg-white shadow-lg' : 'bg-transparent'} ${isScrolled ? 'border-b-4 border-kid-pink' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="relative">
              <div className="bg-gradient-to-r from-kid-pink to-kid-purple p-2 rounded-2xl shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <motion.div
                className="absolute -top-1 -right-1 w-4 h-4 bg-kid-yellow rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div className="font-fredoka-one">
              <h1 className="text-xl font-bold text-gray-800">Little</h1>
              <h2 className="text-xl font-bold text-kid-pink leading-none">Explorers</h2>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 font-comic">
            <motion.a 
              href="#home" 
              className="text-gray-700 hover:text-kid-pink transition-all duration-300 font-semibold text-base relative"
              whileHover={{ y: -2 }}
            >
              Home
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-kid-pink"
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            <motion.a 
              href="#programs" 
              className="text-gray-700 hover:text-kid-blue transition-all duration-300 font-semibold text-base relative"
              whileHover={{ y: -2 }}
            >
              Programs
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-kid-blue"
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            <motion.a 
              href="#gallery" 
              className="text-gray-700 hover:text-kid-yellow transition-all duration-300 font-semibold text-base relative"
              whileHover={{ y: -2 }}
            >
              Gallery
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-kid-yellow"
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            <motion.a 
              href="#testimonials" 
              className="text-gray-700 hover:text-kid-purple transition-all duration-300 font-semibold text-base relative"
              whileHover={{ y: -2 }}
            >
              Testimonials
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-kid-purple"
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            <motion.a 
              href="#contact" 
              className="text-gray-700 hover:text-kid-green transition-all duration-300 font-semibold text-base relative"
              whileHover={{ y: -2 }}
            >
              Contact
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-kid-green"
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            <motion.button 
              className="bg-gradient-to-r from-kid-orange to-kid-yellow text-white px-7 py-2 rounded-full hover:shadow-lg transition-all duration-300 font-bold text-base font-fredoka"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(255, 159, 67, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              Book a Tour
            </motion.button>
          </nav>

          {/* Mobile menu button */}
          <motion.button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div 
            className="md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="px-2 pt-1 pb-2 space-y-1 sm:px-3 border-t">
              <a
                href="#home"
                className="block px-3 py-1 text-gray-700 hover:text-kid-pink transition-colors font-semibold font-comic text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#programs"
                className="block px-3 py-1 text-gray-700 hover:text-kid-blue transition-colors font-semibold font-comic text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Programs
              </a>
              <a
                href="#gallery"
                className="block px-3 py-1 text-gray-700 hover:text-kid-yellow transition-colors font-semibold font-comic text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Gallery
              </a>
              <a
                href="#testimonials"
                className="block px-3 py-1 text-gray-700 hover:text-kid-purple transition-colors font-semibold font-comic text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Testimonials
              </a>
              <a
                href="#contact"
                className="block px-3 py-1 text-gray-700 hover:text-kid-green transition-colors font-semibold font-comic text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <button className="w-full text-left bg-gradient-to-r from-kid-orange to-kid-yellow text-white px-3 py-1 rounded-full hover:shadow-lg transition-all duration-300 font-bold font-fredoka mt-1 text-sm">
                Book a Tour
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;