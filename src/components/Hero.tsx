import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles } from 'lucide-react';

const Hero = () => {
  const floatingElements = [
    { icon: Heart, color: 'text-kid-pink', delay: 0 },
    { icon: Star, color: 'text-kid-yellow', delay: 0.5 },
    { icon: Sparkles, color: 'text-kid-purple', delay: 1 },
  ];

  return (
    <section id="home" className="relative bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50 py-28 min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingElements.map((element, index) => (
          <motion.div
            key={index}
            className={`absolute ${element.color}`}
            initial={{ y: 100, opacity: 0 }}
            animate={{ 
              y: [100, -20, 100],
              opacity: [0, 1, 0],
              rotate: [0, 360]
            }}
            transition={{
              duration: 8,
              delay: element.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              left: `${20 + index * 30}%`,
              top: `${10 + index * 20}%`
            }}
          >
            <element.icon className="w-12 h-12" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 relative z-10 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-bold mb-5 font-fredoka-one"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                background: "linear-gradient(-45deg, #ff6b6b, #4ecdc4, #a55eea, #feca57)",
                backgroundSize: "400% 400%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}
            >
              <motion.span
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Welcome to
              </motion.span>
            <br />
              <motion.span
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Little Explorers
              </motion.span>
            </motion.h1>
          </motion.div>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-7 font-comic font-medium"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Where curiosity, creativity, and care come together! ✨
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <motion.button 
              className="bg-gradient-to-r from-kid-pink to-kid-purple text-white px-9 py-3 rounded-full hover:shadow-2xl transition-all font-bold text-lg font-fredoka relative overflow-hidden"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(255, 107, 107, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-white opacity-0"
                whileHover={{ opacity: 0.1 }}
                transition={{ duration: 0.3 }}
              />
              Book a Tour
              <motion.span
                className="ml-2"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎈
              </motion.span>
            </motion.button>
            
            <motion.button 
              className="border-3 border-kid-blue text-kid-blue px-9 py-3 rounded-full hover:bg-kid-blue hover:text-white transition-all font-bold text-lg font-fredoka relative overflow-hidden"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(78, 205, 196, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
              <motion.span
                className="ml-2"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🚀
              </motion.span>
            </motion.button>
          </motion.div>
        </div>
        
        <motion.div 
          className="max-w-5xl mx-auto relative z-10 mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <motion.img
              src="https://images.pexels.com/photos/8613317/pexels-photo-8613317.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Happy children at Little Explorers daycare"
              className="w-full h-auto object-cover"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            
            {/* Floating badges */}
            <motion.div
              className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-kid-pink font-bold font-fredoka">Safe & Fun! 🛡️</span>
            </motion.div>
            
            <motion.div
              className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            >
              <span className="text-kid-blue font-bold font-fredoka">Learning & Play! 🎨</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;