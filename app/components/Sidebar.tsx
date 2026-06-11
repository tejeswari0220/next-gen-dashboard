'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const menuItems = [
    { name: 'Dashboard', icon: Icons.LayoutDashboard },
    { name: 'Courses', icon: Icons.BookOpen },
    { name: 'Analytics', icon: Icons.BarChart3 },
  ];

  return (
    <nav className="w-full md:w-64 bg-neutral-950 border-b md:border-b-0 md:border-r border-neutral-800 p-5 flex flex-row md:flex-col justify-between md:justify-start gap-6 relative z-30">
      <div className="flex items-center gap-2">
        <Icons.Layers className="text-blue-500" size={24} />
        <span className="text-xl font-bold tracking-wider text-white">NEXT-GEN</span>
      </div>
      <ul className="flex flex-row md:flex-col gap-2 text-sm font-medium relative w-full">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;
          return (
            <li
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer relative transition-colors duration-300 ${isActive ? 'text-white' : 'text-neutral-400 hover:text-white'}`}
            >
              {/* LayoutId background highlight snapping mechanism */}
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-0 bg-neutral-900 rounded-lg -z-10 border border-neutral-800"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon size={18} /> 
              <span className="hidden md:inline">{item.name}</span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}