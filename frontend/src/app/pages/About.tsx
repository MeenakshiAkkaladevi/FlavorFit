import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, AlertCircle, Lightbulb } from 'lucide-react';

export function About() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-poppins font-bold text-4xl sm:text-5xl text-[#2C3E50] mb-6"
          >
            About Flavor Fit
          </motion.h1>
          <p className="text-[#6C7A89] text-lg max-w-3xl mx-auto">
            We are dedicated to improving the lives of residents in care facilities through personalized nutrition and smarter technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#F8FAFC] p-8 rounded-2xl border border-[#EAF6F5]"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                <AlertCircle size={32} />
              </div>
              <h2 className="font-poppins font-bold text-2xl text-[#2C3E50]">The Problem</h2>
            </div>
            <p className="text-[#6C7A89] leading-relaxed">
              Healthcare facilities often struggle with managing diverse dietary needs, allergies, and preferences for numerous residents. 
              Manual tracking leads to errors, food waste, and compromised patient safety. 
              Existing solutions are clunky, hard to use, and lack intelligence.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#F8FAFC] p-8 rounded-2xl border border-[#EAF6F5]"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                <Lightbulb size={32} />
              </div>
              <h2 className="font-poppins font-bold text-2xl text-[#2C3E50]">Our Solution</h2>
            </div>
            <p className="text-[#6C7A89] leading-relaxed">
              Flavor Fit provides an intelligent, automated platform that personalizes meal planning, tracks inventory in real-time, 
              and uses AI to analyze medical reports for immediate dietary adjustments. We bring clarity and safety to nutritional care.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-[#2FA7A0] to-[#2C3E50] p-8 rounded-2xl text-white shadow-lg"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/20 rounded-xl">
                <Target size={32} />
              </div>
              <h2 className="font-poppins font-bold text-2xl">Our Mission</h2>
            </div>
            <p className="text-white/90 leading-relaxed">
              To empower healthcare providers with the tools they need to deliver safe, nutritious, and personalized meals to every resident, 
              enhancing their quality of life and health outcomes.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#EAF6F5] p-8 rounded-2xl border border-[#B6DAD7]"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white rounded-xl text-[#2FA7A0]">
                <Eye size={32} />
              </div>
              <h2 className="font-poppins font-bold text-2xl text-[#2C3E50]">Our Vision</h2>
            </div>
            <p className="text-[#6C7A89] leading-relaxed">
              A world where nutritional care in healthcare facilities is seamless, error-free, and deeply personalized, 
              making food a source of joy and healing rather than stress.
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
