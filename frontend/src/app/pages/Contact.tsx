import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send data to backend
  };

  return (
    <div className="bg-[#F8FAFC] py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-poppins font-bold text-4xl text-[#2C3E50] mb-4">Get in Touch</h1>
          <p className="text-[#6C7A89] text-lg max-w-2xl mx-auto">
            Have questions about how Flavor Fit can help your facility? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-2xl shadow-lg border border-[#EAF6F5]"
          >
            {submitted ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                  <Send size={32} />
                </div>
                <h3 className="font-poppins font-semibold text-2xl text-[#2C3E50] mb-2">Message Sent!</h3>
                <p className="text-[#6C7A89]">Thank you for reaching out. We'll get back to you shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-[#2FA7A0] hover:underline font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#2C3E50] mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[#CFE9E7] focus:border-[#2FA7A0] focus:ring-2 focus:ring-[#2FA7A0]/20 outline-none transition-all bg-[#F8FAFC]"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#2C3E50] mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[#CFE9E7] focus:border-[#2FA7A0] focus:ring-2 focus:ring-[#2FA7A0]/20 outline-none transition-all bg-[#F8FAFC]"
                    placeholder="your@email.com"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#2C3E50] mb-2">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-[#CFE9E7] focus:border-[#2FA7A0] focus:ring-2 focus:ring-[#2FA7A0]/20 outline-none transition-all bg-[#F8FAFC]"
                    placeholder="How can we help you?"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#F4A261] hover:bg-[#e08e4d] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-[#EAF6F5] p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-white p-3 rounded-full text-[#2FA7A0] shadow-sm">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-poppins font-semibold text-lg text-[#2C3E50]">Email Us</h3>
                <p className="text-[#6C7A89] mt-1">support@flavorfit.com</p>
                <p className="text-[#6C7A89]">sales@flavorfit.com</p>
              </div>
            </div>

            <div className="bg-[#EAF6F5] p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-white p-3 rounded-full text-[#2FA7A0] shadow-sm">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-poppins font-semibold text-lg text-[#2C3E50]">Call Us</h3>
                <p className="text-[#6C7A89] mt-1">+1 (555) 123-4567</p>
                <p className="text-[#6C7A89] text-xs mt-1">Mon-Fri, 9am - 6pm EST</p>
              </div>
            </div>

            <div className="bg-[#EAF6F5] p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-white p-3 rounded-full text-[#2FA7A0] shadow-sm">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-poppins font-semibold text-lg text-[#2C3E50]">Visit Us</h3>
                <p className="text-[#6C7A89] mt-1">123 Health Way, Suite 400</p>
                <p className="text-[#6C7A89]">Wellness City, WC 12345</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
