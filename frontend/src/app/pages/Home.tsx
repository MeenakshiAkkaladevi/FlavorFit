import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, CheckCircle2, Star, ShieldCheck, HeartPulse, Leaf, Users, Calendar, ShoppingBag } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#CFE9E7] to-[#B6DAD7] py-20 lg:py-32">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-poppins font-bold text-4xl sm:text-5xl md:text-6xl text-[#2C3E50] leading-tight mb-6"
            >
              Personalized Meals. <br />
              <span className="text-[#2FA7A0]">Smarter Care.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-inter text-lg sm:text-xl text-[#6C7A89] mb-10 max-w-2xl mx-auto"
            >
              Revolutionizing healthcare nutrition with AI-driven insights. Managing dietary needs, allergies, and inventory has never been easier.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link 
                to="/signup"
                className="w-full sm:w-auto px-8 py-4 bg-[#F4A261] hover:bg-[#e08e4d] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Get Started <ArrowRight size={20} />
              </Link>
              <Link 
                to="/login"
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-[#2FA7A0] text-[#2FA7A0] hover:bg-[#2FA7A0] hover:text-white font-semibold rounded-full transition-all flex items-center justify-center"
              >
                Login
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-[#2C3E50] mb-4">Why Choose Flavor Fit?</h2>
            <p className="text-[#6C7A89] max-w-2xl mx-auto">Comprehensive tools designed for modern healthcare facilities to ensure safety, efficiency, and satisfaction.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Resident Profiles", desc: "Detailed profiles with dietary preferences and medical history.", icon: Users },
              { title: "Smart Meal Planning", desc: "AI-generated meal plans tailored to individual needs.", icon: Calendar },
              { title: "Allergy Check", desc: "Automatic alerts for potential allergen conflicts.", icon: ShieldCheck },
              { title: "Inventory Management", desc: "Real-time tracking of ingredients and stock levels.", icon: ShoppingBag },
              { title: "Waste Reports", desc: "Analytics to reduce food waste and optimize costs.", icon: Leaf },
              { title: "Medical Analysis", desc: "Extract dietary needs directly from medical reports.", icon: HeartPulse },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-[#EAF6F5] hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 bg-[#EAF6F5] rounded-full flex items-center justify-center mb-6 text-[#2FA7A0]">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-poppins font-semibold text-xl text-[#2C3E50] mb-3">{feature.title}</h3>
                <p className="text-[#6C7A89] text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-[#2C3E50] mb-4">How It Works</h2>
            <p className="text-[#6C7A89] max-w-2xl mx-auto">Three simple steps to revolutionize your facility's nutrition management.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-[#EAF6F5] -z-10 hidden md:block transform -translate-y-1/2"></div>
            {[
              { step: "1", title: "Create Profiles", desc: "Input resident details, allergies, and preferences." },
              { step: "2", title: "Generate Plans", desc: "Let AI create balanced, safe meal plans instantly." },
              { step: "3", title: "Monitor & Optimize", desc: "Track consumption, waste, and health outcomes." },
            ].map((item, idx) => (
              <div key={idx} className="bg-[#F8FAFC] text-center relative">
                <div className="w-16 h-16 bg-[#2FA7A0] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-md border-4 border-white">
                  {item.step}
                </div>
                <h3 className="font-poppins font-semibold text-xl text-[#2C3E50] mb-3">{item.title}</h3>
                <p className="text-[#6C7A89] text-sm max-w-xs mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-[#2C3E50] mb-4">Trusted by Care Facilities</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Meena", role: "Resident", text: "Flavor Fit ensures I get meals I love without worrying about my allergies. It's truly personalized care." },
              { name: "Vikhyath", role: "Facility Manager", text: "Since using Flavor Fit, our food waste has dropped by 40%. The inventory tracking is a lifesaver." },
              { name: "Yasaswini", role: "Nutritionist", text: "The medical report analysis saves me hours every week. I can focus more on patient care now." },
              { name: "Sriram", role: "Chef", text: "Meal planning is so much easier. I know exactly what to cook and for whom." },
              { name: "Bhargavi", role: "Administrator", text: "A game-changer for our operations. The reporting tools give us clear insights into costs." },
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="bg-[#FAFAFA] p-8 rounded-2xl border border-[#EAF6F5]"
              >
                <div className="flex gap-1 text-[#F4A261] mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#F4A261" />)}
                </div>
                <p className="text-[#6C7A89] italic mb-6">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#EAF6F5] rounded-full flex items-center justify-center font-bold text-[#2FA7A0]">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-[#2C3E50] text-sm">{testimonial.name}</h4>
                    <p className="text-[#6C7A89] text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#2FA7A0]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-white mb-6">Ready to Transform Your Care Facility?</h2>
          <p className="text-white/80 text-lg mb-10">Join thousands of healthcare providers using Flavor Fit to deliver better nutrition.</p>
          <Link 
            to="/signup"
            className="inline-block px-8 py-4 bg-white text-[#2FA7A0] font-semibold rounded-full shadow-lg hover:shadow-xl hover:bg-[#F8FAFC] transition-all"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}


