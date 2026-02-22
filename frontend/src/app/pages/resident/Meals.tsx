import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Sunrise, Sun, Moon, Coffee } from 'lucide-react';
import { cn } from '../../../lib/utils';

export function ResidentMeals() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const [selectedDay, setSelectedDay] = React.useState('Mon');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="font-poppins font-bold text-3xl text-[#2C3E50]">Weekly Meal Plan</h1>
          <p className="text-[#6C7A89]">Personalized nutrition for the week ahead.</p>
        </div>
        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-full border border-[#EAF6F5] shadow-sm">
          <button className="p-1 hover:bg-[#F8FAFC] rounded-full text-[#6C7A89]"><ChevronLeft size={20} /></button>
          <span className="font-semibold text-[#2C3E50]">Feb 12 - Feb 18</span>
          <button className="p-1 hover:bg-[#F8FAFC] rounded-full text-[#6C7A89]"><ChevronRight size={20} /></button>
        </div>
      </div>

      {/* Day Selector */}
      <div className="flex justify-between md:justify-start md:gap-4 overflow-x-auto pb-2">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={cn(
              "px-4 py-3 rounded-xl font-medium text-sm transition-all min-w-[60px]",
              selectedDay === day 
                ? "bg-[#2FA7A0] text-white shadow-md transform scale-105" 
                : "bg-white text-[#6C7A89] border border-[#EAF6F5] hover:border-[#2FA7A0]"
            )}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Meals Grid */}
      <motion.div 
        key={selectedDay}
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {[
          { type: 'Breakfast', icon: Sunrise, time: '8:00 AM', meal: 'Oatmeal with Blueberries', tags: ['Low Sugar', 'High Fiber'] },
          { type: 'Lunch', icon: Sun, time: '1:00 PM', meal: 'Grilled Chicken Caesar Salad', tags: ['High Protein'] },
          { type: 'Snack', icon: Coffee, time: '4:00 PM', meal: 'Apple Slices with Almond Butter', tags: ['Healthy Fats'] },
          { type: 'Dinner', icon: Moon, time: '7:00 PM', meal: 'Baked Salmon with Quinoa', tags: ['Omega-3', 'Gluten Free'] },
        ].map((meal, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-[#EAF6F5] hover:border-[#2FA7A0]/50 transition-colors flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[#6C7A89]">
                <meal.icon size={18} />
                <span className="text-xs font-semibold uppercase tracking-wider">{meal.type}</span>
              </div>
              <span className="text-xs text-[#94A3B8]">{meal.time}</span>
            </div>
            
            <div className="flex-1">
              <h3 className="font-poppins font-semibold text-lg text-[#2C3E50] mb-2">{meal.meal}</h3>
              <div className="flex flex-wrap gap-2 mt-4">
                {meal.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-medium px-2 py-1 bg-[#F8FAFC] text-[#6C7A89] border border-[#EAF6F5] rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
