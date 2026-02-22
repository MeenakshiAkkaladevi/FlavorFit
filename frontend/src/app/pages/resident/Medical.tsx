import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Upload, FileText, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { cn } from '../../../lib/utils';

export function ResidentMedical() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setAnalyzing(true);
      
      // Simulate analysis
      setTimeout(() => {
        setAnalyzing(false);
        setResults({
          conditions: ['Hypertension', 'Lactose Intolerance'],
          allergies: ['Peanuts', 'Shellfish'],
          recommendations: [
            'Low sodium diet recommended.',
            'Avoid dairy products or use lactose-free alternatives.',
            'Increase intake of potassium-rich foods like bananas and spinach.',
            'Strict avoidance of peanut-containing products.'
          ]
        });
      }, 2000);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-poppins font-bold text-3xl text-[#2C3E50]">Medical Reports</h1>
        <p className="text-[#6C7A89]">Upload your medical reports for AI-driven dietary analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Area */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#EAF6F5]">
          <h2 className="font-poppins font-semibold text-xl text-[#2C3E50] mb-6">Upload Report</h2>
          
          {!file ? (
            <div className="border-2 border-dashed border-[#CFE9E7] rounded-xl p-12 text-center hover:bg-[#F8FAFC] transition-colors relative cursor-pointer">
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleUpload}
                accept=".pdf,.jpg,.png,.jpeg"
              />
              <div className="w-16 h-16 bg-[#EAF6F5] text-[#2FA7A0] rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload size={32} />
              </div>
              <p className="text-[#2C3E50] font-medium mb-1">Click to upload or drag and drop</p>
              <p className="text-[#94A3B8] text-sm">PDF, PNG, JPG (max 10MB)</p>
            </div>
          ) : (
            <div className="bg-[#F8FAFC] p-6 rounded-xl border border-[#EAF6F5] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white border border-[#EAF6F5] rounded-lg text-[#2FA7A0]">
                  <FileText size={24} />
                </div>
                <div>
                  <p className="text-[#2C3E50] font-medium text-sm truncate max-w-[200px]">{file.name}</p>
                  <p className="text-[#94A3B8] text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button 
                onClick={() => { setFile(null); setResults(null); }}
                className="text-[#94A3B8] hover:text-red-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          )}

          {analyzing && (
            <div className="mt-8 text-center">
              <div className="w-12 h-12 border-4 border-[#EAF6F5] border-t-[#2FA7A0] rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-[#6C7A89] text-sm animate-pulse">Analyzing medical report with AI...</p>
            </div>
          )}
        </div>

        {/* Results Area */}
        {results && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-[#EAF6F5]"
          >
            <div className="flex items-center gap-2 mb-6 text-[#2FA7A0]">
              <CheckCircle2 size={24} />
              <h2 className="font-poppins font-semibold text-xl text-[#2C3E50]">Analysis Complete</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-[#2C3E50] mb-3 flex items-center gap-2">
                  <AlertTriangle size={18} className="text-[#F4A261]" /> Detected Conditions
                </h3>
                <div className="flex flex-wrap gap-2">
                  {results.conditions.map((c: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-[#F8FAFC] border border-[#EAF6F5] rounded-full text-sm text-[#6C7A89]">{c}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-[#2C3E50] mb-3 flex items-center gap-2">
                  <AlertTriangle size={18} className="text-red-500" /> Detected Allergies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {results.allergies.map((a: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-red-50 border border-red-100 rounded-full text-sm text-red-600">{a}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-[#2C3E50] mb-3">Dietary Recommendations</h3>
                <ul className="space-y-2">
                  {results.recommendations.map((r: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#6C7A89]">
                      <span className="w-1.5 h-1.5 bg-[#2FA7A0] rounded-full mt-2 flex-shrink-0"></span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EAF6F5]">
              <button className="w-full py-3 bg-[#2FA7A0] hover:bg-[#23817C] text-white font-semibold rounded-lg shadow-md transition-all">
                Update Profile with Findings
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
