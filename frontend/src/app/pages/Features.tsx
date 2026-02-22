import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Calendar, 
  ShieldCheck, 
  ShoppingBag, 
  Leaf, 
  HeartPulse, 
  Mic 
} from 'lucide-react';
import { cn } from '../../lib/utils';

const features = [
  {
    title: "Resident Profiles",
    desc: "Create comprehensive digital profiles for each resident, including dietary preferences, dislikes, and specific nutritional needs.",
    icon: Users,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Smart Meal Planning",
    desc: "AI-powered algorithms generate balanced, varied meal plans that adhere to all dietary restrictions and nutritional goals.",
    icon: Calendar,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Allergy Alerts",
    desc: "Automatic cross-referencing of ingredients against resident profiles to flag potential allergens instantly.",
    icon: ShieldCheck,
    color: "bg-red-100 text-red-600"
  },
  {
    title: "Inventory Tracking",
    desc: "Real-time monitoring of kitchen stock with automated low-stock alerts and purchase suggestions.",
    icon: ShoppingBag,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Waste Reduction",
    desc: "Track food waste patterns to optimize purchasing and portioning, saving costs and the environment.",
    icon: Leaf,
    color: "bg-emerald-100 text-emerald-600"
  },
  {
    title: "Medical Report Analysis",
    desc: "Upload medical reports to automatically extract and update dietary recommendations and health conditions.",
    icon: HeartPulse,
    color: "bg-rose-100 text-rose-600"
  },
  {
    title: "Voice Assistant – Sora",
    desc: "Interact with the system hands-free using Sora, our advanced AI assistant for quick queries and updates.",
    icon: Mic,
    color: "bg-indigo-100 text-indigo-600"
  }
];

export function Features() {
  return (
    <div className="bg-[#F8FAFC] py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-poppins font-bold text-4xl text-[#2C3E50] mb-4">Our Powerful Features</h1>
          <p className="text-[#6C7A89] text-lg max-w-2xl mx-auto">
            Everything you need to manage healthcare nutrition efficiently and safely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-[#EAF6F5] hover:shadow-md transition-all"
            >
              <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-6", feature.color)}>
                <feature.icon size={28} />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-[#2C3E50] mb-3">{feature.title}</h3>
              <p className="text-[#6C7A89] leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
