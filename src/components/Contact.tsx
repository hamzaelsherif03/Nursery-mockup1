import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ parentName: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Location",
      info: "123 Learning Lane, Happy Valley, CA 90210",
      color: "from-kid-pink to-pink-300",
      emoji: "📍"
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Phone",
      info: "(555) 123-KIDS",
      color: "from-kid-blue to-blue-300",
      emoji: "📞"
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email",
      info: "hello@littleexplorers.com",
      color: "from-kid-green to-green-300",
      emoji: "✉️"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Hours",
      info: "Monday - Friday: 7:00 AM - 6:00 PM",
      color: "from-kid-purple to-purple-300",
      emoji: "⏰"
    }
  ];

  return (
    <section id="contact" className="py-18 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 relative overflow-hidden mt-8 pb-20">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-20 text-kid-yellow opacity-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-28 h-28" />
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-20 text-kid-pink opacity-20"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <MessageCircle className="w-24 h-24" />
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
            className="text-4xl md:text-5xl font-bold mb-5 font-fredoka-one"
            style={{
              background: "linear-gradient(-45deg, #26de81, #4ecdc4, #a55eea)",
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
            Get in Touch
            <motion.span
              className="ml-4"
              animate={{ 
                rotate: [0, 20, -20, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              👋
            </motion.span>
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 font-comic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Ready to start your child's amazing journey? Let's chat! 🌟
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h3 
              className="text-2xl font-bold text-gray-800 mb-5 font-fredoka"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Let's Connect! 🤝
            </motion.h3>
            <motion.p 
              className="text-lg text-gray-600 mb-10 font-comic"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Ready to give your child the best start? Contact us today to schedule a tour 
              and see why parents love Little Explorers! ✨
            </motion.p>
            
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-6 p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <motion.div 
                    className={`bg-gradient-to-br ${item.color} p-4 rounded-2xl shadow-lg text-white`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {item.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 text-lg font-fredoka">{item.title}</h4>
                    <p className="text-gray-600 font-comic">{item.info}</p>
                  </div>
                  <motion.span
                    className="text-2xl"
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
                    {item.emoji}
                  </motion.span>
                  
                  {/* Hover effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0`}
                    whileHover={{ opacity: 0.05 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div 
            className="bg-white rounded-3xl p-8 shadow-2xl border-4 border-transparent"
            style={{
              background: "linear-gradient(white, white) padding-box, linear-gradient(135deg, #ff6b6b, #4ecdc4, #a55eea) border-box"
            }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h3 
              className="text-2xl font-bold text-gray-800 mb-7 font-fredoka text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Send us a Message 💌
            </motion.h3>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <label htmlFor="parentName" className="block text-lg font-bold text-gray-700 mb-3 font-fredoka">
                  Parent's Name
                </label>
                <motion.input
                  type="text"
                  id="parentName"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleInputChange}
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-kid-blue/20 focus:border-kid-blue transition-all duration-300 font-comic text-lg"
                  whileFocus={{ scale: 1.02 }}
                  required
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <label htmlFor="email" className="block text-lg font-bold text-gray-700 mb-3 font-fredoka">
                  Email Address
                </label>
                <motion.input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-kid-green/20 focus:border-kid-green transition-all duration-300 font-comic text-lg"
                  whileFocus={{ scale: 1.02 }}
                  required
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <label htmlFor="message" className="block text-lg font-bold text-gray-700 mb-3 font-fredoka">
                  Your Message
                </label>
                <motion.textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-kid-purple/20 focus:border-kid-purple transition-all duration-300 resize-none font-comic text-lg"
                  whileFocus={{ scale: 1.02 }}
                  required
                />
              </motion.div>
              
              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-kid-pink via-kid-purple to-kid-blue text-white px-7 py-3 rounded-2xl hover:shadow-2xl transition-all duration-300 font-bold text-lg font-fredoka flex items-center justify-center space-x-3 relative overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(255, 107, 107, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="absolute inset-0 bg-white opacity-0"
                  whileHover={{ opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                />
                <Send className="w-6 h-6" />
                <span>Send Message</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  🚀
                </motion.span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;