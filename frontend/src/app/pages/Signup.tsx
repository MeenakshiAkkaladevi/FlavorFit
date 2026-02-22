import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Lock, ArrowRight, HeartPulse, ChevronRight, Check } from 'lucide-react';
import { cn } from '../../lib/utils';


export function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'resident' | 'staff' | 'admin'>('resident');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    email: '',
    password: '',
    allergies: [] as string[],
    healthConditions: [] as string[],
    preferences: [] as string[]
  });

  const allergens = ['Peanuts', 'Dairy', 'Gluten', 'Soy', 'Shellfish', 'Eggs'];
  const conditions = ['Diabetes', 'Hypertension', 'Celiac Disease', 'Lactose Intolerance'];

  const toggleSelection = (category: 'allergies' | 'healthConditions', item: string) => {
    setFormData(prev => ({
      ...prev,
      [category]: prev[category].includes(item) 
        ? prev[category].filter(i => i !== item)
        : [...prev[category], item]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // If resident and still step 1 → go to step 2
  if (role === "resident" && step === 1) {
    setStep(2);
    return;
  }

  try {
    const response = await fetch("http://localhost:5001/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: formData.fullName,
        age: formData.age,
        email: formData.email,
        password: formData.password,
        role: role,
        allergies: formData.allergies,
        healthConditions: formData.healthConditions
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.error);
      return;
    }

    alert("Account created successfully!");
    
  } catch (error) {
    alert("Server error");
  }
};
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-2xl rounded-2xl shadow-xl border border-[#EAF6F5] overflow-hidden flex flex-col md:flex-row"
      >
        {/* Left Side - Info */}
        <div className="md:w-1/3 bg-gradient-to-br from-[#2FA7A0] to-[#2C3E50] p-8 text-white flex flex-col justify-between">
          <div>
            <Link to="/" className="inline-block mb-8">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-[#2FA7A0]">F</div>
            </Link>
            <h2 className="font-poppins font-bold text-3xl mb-4">Join Flavor Fit</h2>
            <p className="opacity-80 text-sm leading-relaxed">
              Experience personalized nutrition care designed for modern healthcare.
            </p>
          </div>
          <div className="mt-8 hidden md:block">
            <div className="flex items-center gap-2 mb-4 opacity-80 text-sm">
              <Check size={16} /> <span>Smart Meal Plans</span>
            </div>
            <div className="flex items-center gap-2 mb-4 opacity-80 text-sm">
              <Check size={16} /> <span>Allergy Alerts</span>
            </div>
            <div className="flex items-center gap-2 opacity-80 text-sm">
              <Check size={16} /> <span>Health Tracking</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-2/3 p-8">
          <form onSubmit={handleSubmit} className="h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-poppins font-bold text-2xl text-[#2C3E50]">Create Account</h3>
                <span className="text-xs font-semibold text-[#6C7A89] bg-[#EAF6F5] px-2 py-1 rounded">
                  Step {step} of {role === 'resident' ? 2 : 1}
                </span>
              </div>

              {step === 1 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-medium text-[#6C7A89] mb-2">I am a...</label>
                    <div className="flex gap-2">
                      {['resident', 'staff', 'admin'].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r as any)}
                          className={cn(
                            "flex-1 py-2 text-sm font-medium rounded-lg border capitalize transition-all",
                            role === r 
                              ? "bg-[#2FA7A0] text-white border-[#2FA7A0]" 
                              : "bg-white text-[#6C7A89] border-[#EAF6F5] hover:border-[#2FA7A0]"
                          )}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E50] mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-[#CFE9E7] focus:border-[#2FA7A0] focus:ring-2 focus:ring-[#2FA7A0]/20 outline-none transition-all bg-[#F8FAFC]"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E50] mb-1">Age</label>
                      <input
                        type="number"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-[#CFE9E7] focus:border-[#2FA7A0] focus:ring-2 focus:ring-[#2FA7A0]/20 outline-none transition-all bg-[#F8FAFC]"
                        value={formData.age}
                        onChange={(e) => setFormData({...formData, age: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C3E50] mb-1">Email</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-2 rounded-lg border border-[#CFE9E7] focus:border-[#2FA7A0] focus:ring-2 focus:ring-[#2FA7A0]/20 outline-none transition-all bg-[#F8FAFC]"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C3E50] mb-1">Password</label>
                    <input
                      type="password"
                      required
                      className="w-full px-4 py-2 rounded-lg border border-[#CFE9E7] focus:border-[#2FA7A0] focus:ring-2 focus:ring-[#2FA7A0]/20 outline-none transition-all bg-[#F8FAFC]"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && role === 'resident' && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h4 className="font-semibold text-[#2C3E50] mb-3 flex items-center gap-2">
                      <HeartPulse size={18} className="text-[#F4A261]" /> Allergies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {allergens.map((allergen) => (
                        <button
                          key={allergen}
                          type="button"
                          onClick={() => toggleSelection('allergies', allergen)}
                          className={cn(
                            "px-3 py-1.5 text-xs font-medium rounded-full border transition-all",
                            formData.allergies.includes(allergen)
                              ? "bg-[#F4A261] text-white border-[#F4A261]"
                              : "bg-white text-[#6C7A89] border-[#EAF6F5] hover:border-[#F4A261]"
                          )}
                        >
                          {allergen}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#2C3E50] mb-3 flex items-center gap-2">
                      <HeartPulse size={18} className="text-[#2FA7A0]" /> Health Conditions
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {conditions.map((condition) => (
                        <button
                          key={condition}
                          type="button"
                          onClick={() => toggleSelection('healthConditions', condition)}
                          className={cn(
                            "px-3 py-1.5 text-xs font-medium rounded-full border transition-all",
                            formData.healthConditions.includes(condition)
                              ? "bg-[#2FA7A0] text-white border-[#2FA7A0]"
                              : "bg-white text-[#6C7A89] border-[#EAF6F5] hover:border-[#2FA7A0]"
                          )}
                        >
                          {condition}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="mt-8 pt-4 border-t border-[#EAF6F5] flex justify-between items-center">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="text-[#6C7A89] hover:text-[#2C3E50] font-medium text-sm"
                >
                  Back
                </button>
              ) : (
                <div className="text-sm text-[#6C7A89]">
                  Already have an account? <Link to="/login" className="text-[#2FA7A0] hover:underline">Log in</Link>
                </div>
              )}

              <button
                type="submit"
                className="px-8 py-3 bg-[#2FA7A0] hover:bg-[#23817C] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                {step === 1 && role === 'resident' ? 'Next Step' : 'Create Account'}
                {step === 1 && role === 'resident' && <ChevronRight size={18} />}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
