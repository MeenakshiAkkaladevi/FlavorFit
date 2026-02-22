import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { motion } from 'motion/react';

const wasteData = [
  { name: 'Mon', waste: 12 },
  { name: 'Tue', waste: 10 },
  { name: 'Wed', waste: 8 },
  { name: 'Thu', waste: 15 },
  { name: 'Fri', waste: 5 },
  { name: 'Sat', waste: 7 },
  { name: 'Sun', waste: 6 },
];

const satisfactionData = [
  { name: 'Week 1', score: 85 },
  { name: 'Week 2', score: 88 },
  { name: 'Week 3', score: 92 },
  { name: 'Week 4', score: 90 },
];

const costData = [
  { name: 'Jan', savings: 4000 },
  { name: 'Feb', savings: 3000 },
  { name: 'Mar', savings: 5000 },
  { name: 'Apr', savings: 4500 },
  { name: 'May', savings: 6000 },
];

const ingredientData = [
  { name: 'Vegetables', value: 40 },
  { name: 'Grains', value: 30 },
  { name: 'Protein', value: 20 },
  { name: 'Dairy', value: 10 },
];

const COLORS = ['#2FA7A0', '#F4A261', '#2C3E50', '#6C7A89'];

export function StaffReports() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-poppins font-bold text-3xl text-[#2C3E50]">Analytics & Reports</h1>
        <p className="text-[#6C7A89]">Track performance, waste reduction, and cost efficiency.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Food Waste Reduction */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-[#EAF6F5]"
        >
          <h3 className="font-poppins font-semibold text-lg text-[#2C3E50] mb-6">Food Waste (kg)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wasteData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAF6F5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6C7A89', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6C7A89', fontSize: 12}} />
                <Tooltip cursor={{fill: '#F8FAFC'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                <Bar dataKey="waste" fill="#2FA7A0" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Resident Satisfaction */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-[#EAF6F5]"
        >
          <h3 className="font-poppins font-semibold text-lg text-[#2C3E50] mb-6">Resident Satisfaction Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={satisfactionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAF6F5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6C7A89', fontSize: 12}} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#6C7A89', fontSize: 12}} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                <Line type="monotone" dataKey="score" stroke="#F4A261" strokeWidth={3} dot={{r: 4, fill: '#F4A261'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Cost Savings */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-[#EAF6F5]"
        >
          <h3 className="font-poppins font-semibold text-lg text-[#2C3E50] mb-6">Monthly Cost Savings ($)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#EAF6F5" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#6C7A89', fontSize: 12}} width={40} />
                <Tooltip cursor={{fill: '#F8FAFC'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                <Bar dataKey="savings" fill="#2C3E50" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Ingredient Usage */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-[#EAF6F5]"
        >
          <h3 className="font-poppins font-semibold text-lg text-[#2C3E50] mb-6">Ingredient Usage Distribution</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ingredientData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {ingredientData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{fontSize: '12px', color: '#6C7A89'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
