import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Mic, Send } from 'lucide-react';
import { cn } from '../../lib/utils';

export function SoraAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: "Hello! I'm Sora, your AI nutrition assistant. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', text: inputValue }]);
    setInputValue('');
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', text: "I'm processing your request. As a frontend demo, I don't have real AI capabilities yet, but I'm designed to help with meal planning and nutritional advice!" }]);
    }, 1000);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 w-80 md:w-96 bg-white rounded-2xl shadow-xl border border-[#EAF6F5] z-50 flex flex-col overflow-hidden"
            style={{ maxHeight: '600px', height: '500px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#2FA7A0] to-[#2C3E50] p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 p-1.5 rounded-full">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-sm">Sora AI</h3>
                  <span className="text-xs text-white/80 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Online
                  </span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8FAFC]">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={cn(
                    "max-w-[80%] p-3 rounded-2xl text-sm font-inter",
                    msg.role === 'user' 
                      ? "bg-[#2FA7A0] text-white ml-auto rounded-tr-none" 
                      : "bg-white text-[#2C3E50] border border-[#EAF6F5] mr-auto rounded-tl-none shadow-sm"
                  )}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t border-[#EAF6F5]">
              <div className="flex items-center gap-2 bg-[#F1F5F9] rounded-full px-4 py-2">
                <input
                  type="text"
                  placeholder="Ask Sora..."
                  className="flex-1 bg-transparent border-none outline-none text-sm text-[#2C3E50] placeholder:text-[#94A3B8]"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button className="text-[#6C7A89] hover:text-[#2FA7A0]">
                  <Mic size={18} />
                </button>
                <button 
                  onClick={handleSend}
                  className="text-[#2FA7A0] hover:text-[#23817C]"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#2FA7A0] text-white rounded-full shadow-lg flex items-center justify-center z-50 hover:shadow-xl transition-shadow"
      >
        {isOpen ? <X size={24} /> : <Bot size={28} />}
      </motion.button>
    </>
  );
}
