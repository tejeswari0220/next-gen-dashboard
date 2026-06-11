import React, { Suspense } from 'react';
import { supabase, Course } from './lib/supabase';
import * as Icons from 'lucide-react';
import Sidebar from './components/Sidebar';
import AnimatedGrid from './components/AnimatedGrid';
import CourseCard from './components/CourseCard';

async function getCourses(): Promise<Course[]> {
  try {
    const { data, error } = await supabase.from('courses').select('*').order('created_at', { ascending: true });
    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('Database connection error:', err);
    return [];
  }
}

function CourseSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="animate-pulse bg-neutral-900 border border-neutral-800 rounded-xl p-5 h-36 flex flex-col justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neutral-800 rounded-lg"></div>
            <div className="h-4 bg-neutral-800 rounded w-2/3"></div>
          </div>
          <div className="w-full bg-neutral-800 h-2 rounded"></div>
        </div>
      ))}
    </div>
  );
}

async function CourseGrid() {
  const courses = await getCourses();

  if (courses.length === 0) {
    return <p className="text-neutral-500">No courses loaded or database connection issues.</p>;
  }

  return (
    <AnimatedGrid>
      {courses.map((course) => (
        <CourseCard 
          key={course.id}
          title={course.title}
          progress={course.progress}
          iconName={course.icon_name}
        />
      ))}
    </AnimatedGrid>
  );
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-neutral-200 font-sans flex flex-col md:flex-row overflow-x-hidden">
      
      {/* Client Sidebar Interaction */}
      <Sidebar />

      {/* Main Container */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Hero Bento Block */}
          <div className="lg:col-span-2 bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between bg-gradient-to-br from-neutral-900 to-neutral-950 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 via-transparent to-transparent pointer-events-none" />
            <div className="relative z-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">Welcome Back</span>
              <h2 className="text-3xl font-extrabold text-white mt-1">Hello, Student!</h2>
              <p className="text-neutral-400 mt-2 text-sm max-w-md">Your next assignment checkpoint is waiting. Maintain consistency and upscale your streak map indicators daily.</p>
            </div>
            <div className="mt-6 flex items-center gap-4 bg-black/40 border border-neutral-800/80 rounded-xl p-4 w-fit relative z-10">
              <Icons.Flame className="text-orange-500 animate-pulse" size={24} />
              <div>
                <p className="text-xs text-neutral-400">Learning Streak</p>
                <p className="text-lg font-bold text-white">12 Days Active</p>
              </div>
            </div>
          </div>

          {/* Activity Bento Block */}
          <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Activity Overview</h3>
              <p className="text-xs text-neutral-400">Visual mapping metrics for your execution times inside active coding sandboxes.</p>
            </div>
            <div className="grid grid-cols-7 gap-2 my-4">
              {Array.from({ length: 28 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`h-6 rounded-sm transition-all duration-300 hover:scale-110 cursor-pointer ${i % 3 === 0 ? 'bg-blue-500/80 shadow-[0_0_10px_rgba(59,130,246,0.3)]' : i % 5 === 0 ? 'bg-indigo-600' : 'bg-neutral-800'}`}
                ></div>
              ))}
            </div>
          </div>

          {/* Dynamic Modules Block */}
          <div className="lg:col-span-3 mt-4">
            <h3 className="text-xl font-bold text-white mb-4">Active Modules</h3>
            <Suspense fallback={<CourseSkeleton />}>
              <CourseGrid />
            </Suspense>
          </div>

        </section>
      </main>
    </div>
  );
}