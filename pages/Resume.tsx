
import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, FileText, Check } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const Resume: React.FC = () => {
  return (
    <div className="py-12">
      <SectionHeader 
        title="Professional Resume" 
        subtitle="A curated summary of my technical journey and core professional values." 
      />

      <div className="flex flex-col xl:flex-row gap-16 mt-20">
        {/* Animated Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="w-full xl:w-[400px] shrink-0"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 rounded-[3rem] shadow-2xl sticky top-28 overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-primary-500" />
            
            <div className="space-y-10">
              <div className="text-center space-y-4">
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="mx-auto w-24 h-24 bg-primary-500 text-white rounded-[2rem] flex items-center justify-center shadow-xl shadow-primary-500/30"
                >
                  <FileText size={48} />
                </motion.div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black">Alex_Rivera_CV.pdf</h3>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Version 2.4 • 2024</p>
                </div>
              </div>

              <div className="space-y-4">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[1.5rem] font-black shadow-xl transition-all"
                >
                  <Download size={22} /> Get CV (PDF)
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-[1.5rem] font-black transition-all hover:bg-primary-500 hover:text-white"
                >
                  <Eye size={22} /> Full Screen
                </motion.button>
              </div>

              <div className="pt-10 border-t border-slate-100 dark:border-slate-800 space-y-6">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Key Qualities</h4>
                <div className="space-y-4">
                  {[
                    "Senior Engineering Experience",
                    "Advanced AI Implementation",
                    "Leadership & Mentorship",
                    "Scalable System Architecture"
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + (i * 0.1) }}
                      className="flex items-center gap-4 text-slate-600 dark:text-slate-400 font-bold text-sm"
                    >
                      <div className="w-6 h-6 bg-green-500/10 text-green-500 rounded-lg flex items-center justify-center">
                        <Check size={14} />
                      </div>
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Paper Unfold Viewer */}
        <motion.div 
          initial={{ opacity: 0, rotateY: 20, x: 40 }}
          animate={{ opacity: 1, rotateY: 0, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex-grow perspective-2000"
        >
          <div className="w-full min-h-[1000px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] relative group cursor-zoom-in">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 to-transparent dark:from-slate-800/20 pointer-events-none" />
            
            {/* Professional Resume UI Mockup */}
            <div className="p-16 md:p-24 space-y-16">
              <header className="flex justify-between items-start">
                <div className="space-y-4">
                  <div className="h-12 w-64 bg-slate-900 dark:bg-white rounded-2xl" />
                  <div className="h-4 w-48 bg-primary-500 rounded-lg" />
                </div>
                <div className="space-y-2">
                  <div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded" />
                </div>
              </header>

              <div className="grid grid-cols-3 gap-12">
                <div className="col-span-2 space-y-12">
                  <section className="space-y-6">
                    <div className="h-6 w-32 bg-slate-300 dark:bg-slate-700 rounded-lg" />
                    <div className="space-y-3">
                      <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                      <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                      <div className="h-4 w-4/5 bg-slate-100 dark:bg-slate-800 rounded" />
                    </div>
                  </section>
                  <section className="space-y-8">
                    <div className="h-6 w-40 bg-slate-300 dark:bg-slate-700 rounded-lg" />
                    <div className="space-y-10">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="space-y-4">
                          <div className="flex justify-between">
                            <div className="h-5 w-48 bg-slate-200 dark:bg-slate-700 rounded" />
                            <div className="h-4 w-24 bg-slate-100 dark:bg-slate-800 rounded" />
                          </div>
                          <div className="h-3 w-32 bg-primary-500/20 rounded" />
                          <div className="space-y-2">
                            <div className="h-3 w-full bg-slate-50 dark:bg-slate-800/50 rounded" />
                            <div className="h-3 w-full bg-slate-50 dark:bg-slate-800/50 rounded" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
                <div className="space-y-12">
                   <div className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem] space-y-8">
                     <div className="h-6 w-24 bg-slate-300 dark:bg-slate-700 rounded-lg" />
                     <div className="flex flex-wrap gap-2">
                        {[1,2,3,4,5,6,7,8,9].map(i => (
                          <div key={i} className="h-8 w-16 bg-white dark:bg-slate-700 rounded-lg shadow-sm" />
                        ))}
                     </div>
                   </div>
                   <div className="p-8 space-y-8">
                     <div className="h-6 w-24 bg-slate-300 dark:bg-slate-700 rounded-lg" />
                     <div className="space-y-4">
                        <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                        <div className="h-4 w-4/5 bg-slate-100 dark:bg-slate-800 rounded" />
                     </div>
                   </div>
                </div>
              </div>
            </div>

            {/* Viewer Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-white/40 dark:bg-slate-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black shadow-2xl flex items-center gap-3">
                  <Eye size={20} /> Preview Mode
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Resume;
