import React from 'react';
import { ShoppingBag, AlertTriangle, CheckCircle2, Search } from 'lucide-react';
import { cn } from '../../../lib/utils';

export function StaffInventory() {
  const inventory = [
    { id: 1, item: "Rice (Basmati)", category: "Grains", quantity: "45 kg", status: "High", lastUpdated: "2 days ago" },
    { id: 2, item: "Milk (Whole)", category: "Dairy", quantity: "12 L", status: "Low", lastUpdated: "Today" },
    { id: 3, item: "Paneer", category: "Dairy", quantity: "5 kg", status: "Medium", lastUpdated: "Yesterday" },
    { id: 4, item: "Mixed Vegetables", category: "Produce", quantity: "2 kg", status: "Critical", lastUpdated: "Today" },
    { id: 5, item: "Wheat Flour", category: "Grains", quantity: "30 kg", status: "High", lastUpdated: "3 days ago" },
    { id: 6, item: "Lentils (Toor Dal)", category: "Grains", quantity: "15 kg", status: "Medium", lastUpdated: "1 week ago" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="font-poppins font-bold text-3xl text-[#2C3E50]">Inventory</h1>
          <p className="text-[#6C7A89]">Manage kitchen stock and track consumption.</p>
        </div>
        <button className="px-6 py-2 bg-[#F4A261] text-white rounded-lg hover:bg-[#e08e4d] transition-colors font-semibold shadow-md">
          + Add Item
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-[#EAF6F5] overflow-hidden">
        <div className="p-6 border-b border-[#EAF6F5] flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-64">
             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#94A3B8]" size={18} />
             <input 
               type="text" 
               placeholder="Search inventory..." 
               className="w-full pl-10 pr-4 py-2 bg-[#F8FAFC] border border-[#EAF6F5] rounded-lg text-sm focus:outline-none focus:border-[#2FA7A0]"
             />
          </div>
          <div className="flex gap-2">
            <select className="bg-[#F8FAFC] border border-[#EAF6F5] text-[#6C7A89] text-sm rounded-lg focus:ring-[#2FA7A0] focus:border-[#2FA7A0] block p-2.5">
              <option>All Categories</option>
              <option>Grains</option>
              <option>Dairy</option>
              <option>Produce</option>
            </select>
            <select className="bg-[#F8FAFC] border border-[#EAF6F5] text-[#6C7A89] text-sm rounded-lg focus:ring-[#2FA7A0] focus:border-[#2FA7A0] block p-2.5">
              <option>Status</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
              <option>Critical</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F8FAFC] text-[#6C7A89] text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last Updated</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAF6F5]">
              {inventory.map((item) => (
                <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-6 py-4 font-medium text-[#2C3E50]">{item.item}</td>
                  <td className="px-6 py-4 text-[#6C7A89] text-sm">{item.category}</td>
                  <td className="px-6 py-4 text-[#2C3E50] font-mono text-sm">{item.quantity}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1",
                      item.status === 'High' ? "bg-green-100 text-green-600" :
                      item.status === 'Medium' ? "bg-blue-100 text-blue-600" :
                      item.status === 'Low' ? "bg-orange-100 text-orange-600" :
                      "bg-red-100 text-red-600"
                    )}>
                      {item.status === 'High' && <CheckCircle2 size={12} />}
                      {item.status === 'Medium' && <CheckCircle2 size={12} />}
                      {(item.status === 'Low' || item.status === 'Critical') && <AlertTriangle size={12} />}
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#94A3B8] text-xs">{item.lastUpdated}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#2FA7A0] hover:underline text-xs font-medium">Restock</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
