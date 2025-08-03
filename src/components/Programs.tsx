import React from 'react';
import { Baby, Palette, GraduationCap, Heart, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Programs = () => {
  const programs = [
    {
      icon: <Baby className="w-16 h-16 text-kid-pink" />,
      title: "Toddlers (1-3 yrs)",
      description: "Safe & playful environment with daily development activities.",
      features: ["Sensory play 🧸", "Music & movement 🎵", "Social skills 👫", "Early learning 📚"],
      color: "from-kid-pink to-pink-300",
      emoji: "🧸"
    },
    {
      icon: <Palette className="w-16 h-16 text-kid-blue" />,
      title: "Preschool (3-5 yrs)",
      description: "Creative learning, snacks, music, and structured social time.",
      features: ["Art & creativity 🎨", "Pre-reading skills 📖", "Math concepts 🔢", "Science exploration 🔬"],
      color: "from-kid-blue to-blue-300",
      emoji: "🎨"
    },
    {
      icon: <GraduationCap className="w-16 h-16 text-kid-purple" />,
      title: "After School",
      description: "Homework help, games, and enrichment in a nurturing space.",
      features: ["Homework support 📝", "Creative activities 🎭", "Outdoor play ⚽", "Snack time 🍎"],
      color: "from-kid-purple to-purple-300",
      emoji: "🎓"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="programs" className="py-14 bg-gradient-to-br from-yellow-50 via-green-50 to-blue-50 relative overflow-hidden mt-8">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 left-10 text-kid-yellow opacity-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Star className="w-20 h-20" />
        </motion.div>
        <motion.div
          className="absolute bottom-10 right-10 text-kid-pink opacity-20"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <Heart className="w-24 h-24" />
        </motion.div>
        <motion.div
          className="absolute top-1/2 left-1/4 text-kid-blue opacity-20"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Sparkles className="w-16 h-16" />
        </motion.div>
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
            className="text-4xl md:text-5xl font-bold mb-5 font-fredoka-one leading-tight"
            style={{
              background: "linear-gradient(-45deg, #4ecdc4, #a55eea, #ff6b6b)",
              backgroundSize: "400% 400%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              paddingBottom: "0.2em"
            }}
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Our Programs
            <motion.span
              className="ml-4"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌟
            </motion.span>
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 font-comic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Discover the perfect program for your little explorer! 🚀
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {programs.map((program, index) => (
            <motion.div
              key={index}
              className="relative bg-white rounded-3xl p-7 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border-4 border-transparent hover:border-opacity-50"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
              }}
              style={{
                background: `linear-gradient(135deg, white 0%, white 100%)`,
                borderImage: `linear-gradient(135deg, ${program.color.split(' ')[1]}, ${program.color.split(' ')[3]}) 1`
              }}
            >
              {/* Floating emoji */}
              <motion.div
                className="absolute -top-4 -right-4 text-4xl"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  y: [0, -5, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  delay: index * 0.5
                }}
              >
                {program.emoji}
              </motion.div>

              <div className="text-center mb-8">
                <motion.div 
                  className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${program.color} rounded-3xl mb-5 shadow-lg`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="scale-90">{program.icon}</div>
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 font-fredoka">
                  {program.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed font-comic">
                  {program.description}
                </p>
              </div>
              
              <ul className="space-y-4">
                {program.features.map((feature, featureIndex) => (
                  <motion.li 
                    key={featureIndex} 
                    className="flex items-center text-gray-700 font-comic font-medium"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: featureIndex * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <motion.div 
                      className={`w-3 h-3 bg-gradient-to-r ${program.color} rounded-full mr-4 shadow-sm`}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        delay: featureIndex * 0.2
                      }}
                    />
                    <span className="text-lg">{feature}</span>
                  </motion.li>
                ))}
              </ul>
              
              {/* Hover effect overlay */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-0 rounded-3xl`}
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

export default Programs;