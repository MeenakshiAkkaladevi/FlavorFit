import React from 'react';
import { Search, ArrowUpRight, Filter } from 'lucide-react';
import { cn } from '../../../lib/utils';

export function StaffResidents() {
  const residents = [
    { id: 1, name: "Meena", room: "101", condition: "Hypertension", diet: "Low Sodium", status: "Active" },
    { id: 2, name: "Vikhyath", room: "102", condition: "None", diet: "Standard", status: "Active" },
    { id: 3, name: "Yasaswini", room: "103", condition: "Diabetes", diet: "Low Sugar", status: "Review" },
    { id: 4, name: "Sriram", room: "104", condition: "Celiac", diet: "Gluten Free", status: "Active" },
    { id: 5, name: "Bhargavi", room: "105", condition: "Lactose Intolerance", diet: "Dairy Free", status: "Away" },
    { id: 6, name: "Arjun", room: "106", condition: "None", diet: "Standard", status: "Active" },
    { id: 7, name: "Priya", room: "107", condition: "Nut Allergy", diet: "Nut Free", status: "Active" },
    { id: 8, name: "Rahul", room: "108", condition: "High Cholesterol", diet: "Low Fat", status: "Active" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="font-poppins font-bold text-3xl text-[#2C3E50]">Residents</h1>
          <p className="text-[#6C7A89]">Manage resident profiles and dietary needs.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-[#EAF6F5] rounded-lg text-[#6C7A89] hover:text-[#2FA7A0] transition-colors flex items-center gap-2 text-sm font-medium">
            <Filter size={16} /> Filter List
          </button>
          <button className="px-4 py-2 bg-[#2FA7A0] text-white rounded-lg hover:bg-[#23817C] transition-colors text-sm font-medium shadow-sm">
            + Add New Resident
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-[#EAF6F5] overflow-hidden">
        <div className="p-6 border-b border-[#EAF6F5] flex items-center gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#94A3B8]" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, room, or condition..." 
              className="w-full pl-10 pr-4 py-2 bg-[#F8FAFC] border border-[#EAF6F5] rounded-lg text-sm focus:outline-none focus:border-[#2FA7A0]"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F8FAFC] text-[#6C7A89] text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Room</th>
                <th className="px-6 py-4">Condition</th>
                <th className="px-6 py-4">Diet Plan</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAF6F5]">
              {residents.map((resident) => (
                <tr key={resident.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#EAF6F5] flex items-center justify-center font-bold text-[#2FA7A0] text-xs">
                        {resident.name[0]}
                      </div>
                      <span className="font-medium text-[#2C3E50]">{resident.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#6C7A89] text-sm">{resident.room}</td>
                  <td className="px-6 py-4 text-[#6C7A89] text-sm">{resident.condition}</td>
                  <td className="px-6 py-4 text-[#6C7A89] text-sm">
                    <span className="px-2 py-1 bg-[#EAF6F5] text-[#2FA7A0] rounded text-xs font-medium">
                      {resident.diet}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      resident.status === 'Active' ? "bg-green-100 text-green-600" :
                      resident.status === 'Review' ? "bg-yellow-100 text-yellow-600" :
                      "bg-gray-100 text-gray-600"
                    )}>
                      {resident.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#94A3B8] hover:text-[#2FA7A0]">
                      <ArrowUpRight size={18} />
                    </button>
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
