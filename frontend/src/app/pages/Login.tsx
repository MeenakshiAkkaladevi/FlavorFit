import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, Lock, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'resident' | 'staff' | 'admin'>('resident');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Login failed");
        return;
      }

      alert("Login successful!");

      // Redirect based on role from DB
      if (data.user.role === "resident") {
        navigate("/resident/dashboard");
      } 
      else if (data.user.role === "staff") {
        navigate("/staff/dashboard");
      } 
      else {
        navigate("/admin/dashboard");
      }

    } catch (error) {
      alert("Server error. Make sure backend is running.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-[#EAF6F5] overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#2FA7A0] to-[#2C3E50] p-8 text-center">
          <Link to="/" className="inline-block mb-4">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mx-auto shadow-md">
              <span className="text-[#2FA7A0] font-bold text-2xl">F</span>
            </div>
          </Link>
          <h2 className="font-poppins font-bold text-2xl text-white">Welcome Back</h2>
          <p className="text-white/80 text-sm mt-2">Sign in to your Flavor Fit account</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">

            <div>
              <label className="block text-sm font-medium text-[#6C7A89] mb-2">I am a...</label>
              <div className="grid grid-cols-3 gap-2 bg-[#F8FAFC] p-1 rounded-lg border border-[#EAF6F5]">
                {['resident', 'staff', 'admin'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r as any)}
                    className={cn(
                      "py-2 text-xs font-medium rounded-md capitalize transition-all",
                      role === r 
                        ? "bg-[#2FA7A0] text-white shadow-sm" 
                        : "text-[#6C7A89] hover:bg-white hover:text-[#2C3E50]"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#94A3B8]">
                  <User size={18} />
                </div>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full pl-10 pr-4 py-3 bg-[#F8FAFC] border border-[#EAF6F5] rounded-lg text-[#2C3E50] focus:ring-2 focus:ring-[#2FA7A0]/20 focus:border-[#2FA7A0] outline-none transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#94A3B8]">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  className="w-full pl-10 pr-4 py-3 bg-[#F8FAFC] border border-[#EAF6F5] rounded-lg text-[#2C3E50] focus:ring-2 focus:ring-[#2FA7A0]/20 focus:border-[#2FA7A0] outline-none transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#F4A261] hover:bg-[#e08e4d] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              Sign In <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#6C7A89] text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[#2FA7A0] hover:underline font-medium">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}