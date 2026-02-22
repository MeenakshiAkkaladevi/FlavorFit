import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Calendar, FileText, Settings, Utensils, Mic, ArrowUpRight } from 'lucide-react';
import { cn } from '../../../lib/utils';

export function ResidentDashboard() {
  const greeting = "Good Morning, Meena";
  
  const stats = [
    { 
      title: "Today's Meals", 
      value: "3 Meals Planned", 
      desc: "Breakfast, Lunch, Dinner", 
      icon: Utensils, 
      color: "bg-orange-100 text-orange-600",
      link: "/resident/meals"
    },
    { 
      title: "Weekly Plan", 
      value: "View Menu", 
      desc: "Upcoming for next 7 days", 
      icon: Calendar, 
      color: "bg-blue-100 text-blue-600",
      link: "/resident/meals"
    },
    { 
      title: "Medical Report", 
      value: "Upload New", 
      desc: "Last updated: 2 days ago", 
      icon: FileText, 
      color: "bg-green-100 text-green-600",
      link: "/resident/medical"
    },
    { 
      title: "My Preferences", 
      value: "Vegetarian", 
      desc: "Allergies: Peanuts", 
      icon: Settings, 
      color: "bg-purple-100 text-purple-600",
      link: "/resident/preferences"
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-poppins font-bold text-3xl text-[#2C3E50]">{greeting}</h1>
          <p className="text-[#6C7A89]">Here's what's happening today with your nutrition.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-[#EAF6F5]">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-medium text-[#6C7A89]">System Operational</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Link 
              to={stat.link}
              className="block bg-white p-6 rounded-2xl shadow-sm border border-[#EAF6F5] hover:shadow-md transition-all group h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-xl", stat.color)}>
                  <stat.icon size={24} />
                </div>
                <ArrowUpRight size={20} className="text-[#94A3B8] group-hover:text-[#2FA7A0] transition-colors" />
              </div>
              <h3 className="text-[#6C7A89] text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-[#2C3E50] text-lg font-bold">{stat.value}</p>
              <p className="text-[#94A3B8] text-xs mt-2">{stat.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Menu */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-[#EAF6F5]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-poppins font-semibold text-xl text-[#2C3E50]">Today's Menu</h2>
            <Link to="/resident/meals" className="text-[#2FA7A0] text-sm font-medium hover:underline">View Full Week</Link>
          </div>
          
          <div className="space-y-4">
            {[
              { type: 'Breakfast', time: '8:00 AM', meal: 'Oatmeal with Berries & Almonds', cal: '350 kcal' },
              { type: 'Lunch', time: '1:00 PM', meal: 'Grilled Chicken Salad with Quinoa', cal: '450 kcal' },
              { type: 'Snack', time: '4:00 PM', meal: 'Greek Yogurt with Honey', cal: '150 kcal' },
              { type: 'Dinner', time: '7:00 PM', meal: 'Baked Salmon with Steamed Vegetables', cal: '500 kcal' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#EAF6F5] hover:border-[#2FA7A0]/30 transition-colors">
                <div className="w-16 text-center">
                  <span className="block text-xs text-[#94A3B8] font-bold uppercase">{item.type}</span>
                  <span className="block text-xs text-[#6C7A89]">{item.time}</span>
                </div>
                <div className="flex-1 border-l border-[#EAF6F5] pl-4">
                  <h4 className="text-[#2C3E50] font-medium text-sm md:text-base">{item.meal}</h4>
                </div>
                <div className="text-xs font-semibold text-[#2FA7A0] bg-[#EAF6F5] px-2 py-1 rounded">
                  {item.cal}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Talk to Sora */}
        <div className="bg-gradient-to-br from-[#2FA7A0] to-[#2C3E50] p-6 rounded-2xl text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 bg-white/5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
          
          <div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
              <Mic size={24} />
            </div>
            <h2 className="font-poppins font-semibold text-xl mb-2">Talk to Sora</h2>
            <p className="text-white/80 text-sm mb-6">Need to change your meal plan or update allergies? Just ask Sora.</p>
          </div>

          <button className="w-full py-3 bg-white text-[#2FA7A0] font-semibold rounded-xl shadow-lg hover:bg-[#F8FAFC] transition-colors flex items-center justify-center gap-2">
            Start Conversation <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
