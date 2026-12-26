import React, { useState } from 'react';
import { SoftwareCatalog } from './SoftwareCatalog';
import { HardwareCatalog } from './HardwareCatalog';
import { SmartCabinetsCatalog } from './SmartCabinetsCatalog';
import { Key, Monitor, BatteryCharging } from 'lucide-react';

interface ProductsPageProps {
  onOpenBooking: () => void;
}

type TabId = 'software' | 'hardware' | 'cabinets';

export const ProductsPage: React.FC<ProductsPageProps> = ({ onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState<TabId>('software');

  const tabs = [
    { id: 'software', label: 'Bản quyền Phần mềm', icon: Key },
    { id: 'hardware', label: 'Máy tính & Laptop', icon: Monitor },
    { id: 'cabinets', label: 'Tủ sạc Đa năng', icon: BatteryCharging },
  ] as const;

  return (
    <div className="w-full flex flex-col bg-slate-50 min-h-screen pb-12">
      {/* Sub Navbar (Tabs) */}
      <div className="bg-white border-b border-slate-200 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto hide-scrollbar py-4 md:py-6">
            <div className="flex space-x-3 mx-auto min-w-max">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'animate-pulse' : ''}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-grow animate-in fade-in slide-in-from-bottom-4 duration-500">
        {activeTab === 'software' && <SoftwareCatalog onOpenBooking={onOpenBooking} />}
        {activeTab === 'hardware' && <HardwareCatalog onOpenBooking={onOpenBooking} />}
        {activeTab === 'cabinets' && <SmartCabinetsCatalog onOpenBooking={onOpenBooking} />}
      </div>
    </div>
  );
};
