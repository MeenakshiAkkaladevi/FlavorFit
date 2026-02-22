import React from 'react';
import { motion } from 'motion/react';
import { ToggleLeft, ToggleRight, Save, ShieldCheck, HeartPulse, Star } from 'lucide-react';
import { cn } from '../../../lib/utils';

export function ResidentPreferences() {
  const [allergies, setAllergies] = React.useState(['Peanuts']);
  const [diets, setDiets] = React.useState(['Vegetarian']);

  const toggleAllergy = (a: string) => {
    setAllergies(prev => prev.includes(a) ? prev.filter(i => i !== a) : [...prev, a]);
  };

  const toggleDiet = (d: string) => {
    setDiets(prev => prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d]);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-poppins font-bold text-3xl text-[#2C3E50]">My Preferences</h1>
        <p className="text-[#6C7A89]">Customize your meal plans to suit your needs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Allergies */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-[#EAF6F5]"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#EAF6F5]">
            <div className="p-2 bg-red-50 text-red-500 rounded-lg">
              <ShieldCheck size={24} />
            </div>
            <h2 className="font-poppins font-semibold text-xl text-[#2C3E50]">Allergies</h2>
          </div>
          
          <div className="space-y-3">
            {['Peanuts', 'Tree Nuts', 'Dairy', 'Eggs', 'Gluten', 'Soy', 'Shellfish'].map((item) => (
              <div 
                key={item} 
                onClick={() => toggleAllergy(item)}
                className={cn(
                  "flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all border",
                  allergies.includes(item) 
                    ? "bg-red-50 border-red-200" 
                    : "bg-[#F8FAFC] border-[#F1F5F9] hover:border-[#CFE9E7]"
                )}
              >
                <span className={cn("font-medium", allergies.includes(item) ? "text-red-700" : "text-[#6C7A89]")}>
                  {item}
                </span>
                {allergies.includes(item) 
                  ? <ToggleRight className="text-red-500" size={24} /> 
                  : <ToggleLeft className="text-[#94A3B8]" size={24} />
                }
              </div>
            ))}
          </div>
        </motion.div>

        {/* Diets */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-[#EAF6F5]"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#EAF6F5]">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <HeartPulse size={24} />
            </div>
            <h2 className="font-poppins font-semibold text-xl text-[#2C3E50]">Dietary Goals</h2>
          </div>
          
          <div className="space-y-3">
            {['Vegetarian', 'Vegan', 'Keto', 'Paleo', 'Low Carb', 'Low Sodium', 'Diabetic Friendly'].map((item) => (
              <div 
                key={item} 
                onClick={() => toggleDiet(item)}
                className={cn(
                  "flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all border",
                  diets.includes(item) 
                    ? "bg-green-50 border-green-200" 
                    : "bg-[#F8FAFC] border-[#F1F5F9] hover:border-[#CFE9E7]"
                )}
              >
                <span className={cn("font-medium", diets.includes(item) ? "text-green-700" : "text-[#6C7A89]")}>
                  {item}
                </span>
                {diets.includes(item) 
                  ? <ToggleRight className="text-green-600" size={24} /> 
                  : <ToggleLeft className="text-[#94A3B8]" size={24} />
                }
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="flex justify-end">
        <button className="px-8 py-3 bg-[#2FA7A0] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2">
          <Save size={18} /> Save Preferences
        </button>
      </div>
    </div>
  );
}
