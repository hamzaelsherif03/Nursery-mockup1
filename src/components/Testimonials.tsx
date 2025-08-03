import React from 'react';
import { Star, Quote, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Little Explorers gave our daughter the confidence to grow and express herself. We couldn't be happier!",
      author: "Sarah M.",
      rating: 5,
      emoji: "😊",
      color: "from-kid-pink to-pink-300"
    },
    {
      quote: "The staff is warm, the place is clean, and the activities are so fun. Best decision we've made.",
      author: "Michael & Jennifer R.",
      rating: 5,
      emoji: "🥰",
      color: "from-kid-blue to-blue-300"
    },
    {
      quote: "Our son loves going to Little Explorers every day. The teachers are amazing and truly care about each child.",
      author: "Emily Chen",
      rating: 5,
      emoji: "💖",
      color: "from-kid-purple to-purple-300"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="testimonials" className="py-28 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 relative overflow-hidden">
      {/* Background hearts */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-kid-pink opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          >
            <Heart className="w-12 h-12" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16 pt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-5 font-fredoka-one"
            style={{
              background: "linear-gradient(-45deg, #ff6b6b, #a55eea, #feca57)",
              backgroundSize: "400% 400%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            What Parents Say
            <motion.span
              className="ml-4"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💕
            </motion.span>
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 font-comic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Hear from our amazing Little Explorers families! 👨‍👩‍👧‍👦
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="relative bg-white rounded-3xl p-7 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border-2 border-transparent hover:border-opacity-30"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.03,
                rotateY: 3,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
              }}
            >
              {/* Floating emoji */}
              <motion.div
                className="absolute -top-3 -right-3 text-3xl"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  delay: index * 0.5
                }}
              >
                {testimonial.emoji}
              </motion.div>

              <div className="mb-8">
                <motion.div
                  className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${testimonial.color} rounded-2xl mb-5 shadow-lg`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Quote className="w-8 h-8 text-white" />
                </motion.div>
                <p className="text-gray-700 text-base leading-relaxed italic font-comic">
                  "{testimonial.quote}"
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-gray-800 font-fredoka text-lg">
                    {testimonial.author}
                  </p>
                </div>
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <Star className="w-6 h-6 text-kid-yellow fill-current drop-shadow-sm" />
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Hover effect overlay */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 rounded-3xl`}
                whileHover={{ opacity: 0.05 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;