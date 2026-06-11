'use client';

import { motion } from 'framer-motion';
import React from 'react';
import * as Icons from 'lucide-react';

interface CourseCardProps {
  title: string;
  progress: number;
  iconName: string;
}

export default function CourseCard({ title, progress, iconName }: CourseCardProps) {
  const IconComponent = (Icons as any)[iconName] || Icons.BookOpen;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <motion.article 
      variants={cardVariants}
      whileHover={{ scale: 1.02, borderColor: 'rgba(59, 130, 246, 0.5)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }} // Spring constraints
      className="bg-neutral-900/80 border border-neutral-800 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden group cursor-pointer shadow-lg"
    >
      {/* Background Subtle Gradient Mesh Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="flex items-start gap-4 relative z-10">
        <div className="p-3 bg-neutral-800 text-blue-400 rounded-lg group-hover:text-blue-300 transition-colors">
          <IconComponent size={20} />
        </div>
        <h3 className="text-lg font-medium text-white group-hover:text-blue-400 transition-colors">{title}</h3>
      </div>
      
      <div className="mt-4 relative z-10">
        <div className="flex justify-between text-xs text-neutral-400 mb-1">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
          {/* Animated Progress Bar */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full"
          />
        </div>
      </div>
    </motion.article>
  );
}