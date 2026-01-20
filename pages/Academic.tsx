
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Book, Star } from 'lucide-react';
import { EDUCATIONS } from '../constants';
import SectionHeader from '../components/SectionHeader';

const Academic: React.FC = () => {
  return (
    <div className="py-12">
      <SectionHeader 
        title="Knowledge Base" 
        subtitle="Exploring the academic foundations that shaped my architectural thinking and technical expertise." 
      />

      <div className="max-w-5xl mx-auto space-y-24 mt-20 relative">
        {/* Central vertical line for desktop */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-100 dark:bg-slate-900 hidden lg:block -translate-x-1/2" />

        {EDUCATIONS.map((edu, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div 
              key={edu.id}
              initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-0 ${isEven ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 w-full lg:px-12">
                <motion.div 
                  whileHover={{ scale: 1.02, rotate: isEven ? -1 : 1 }}
                  className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-10 rounded-[3rem] shadow-xl hover:shadow-2xl transition-all relative group"
                >
                  <div className="absolute top-8 right-8 text-primary-500 opacity-20 group-hover:opacity-100 transition-opacity">
                    <Star size={32} />
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start gap-5">
                      <div className="p-5 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-2xl text-white shadow-lg shadow-primary-500/20">
                        <GraduationCap size={32} />
                      </div>
                      <div>
                        <span className="text-xs font-black text-primary-500 uppercase tracking-widest">{edu.period}</span>
                        <h3 className="text-3xl font-black mt-1 leading-tight">{edu.institution}</h3>
                        <p className="text-xl font-bold text-slate-500 mt-1">{edu.degree}</p>
                      </div>
                    </div>

                    <div className="h-px w-full bg-slate-100 dark:bg-slate-800" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <h4 className="flex items-center gap-2 text-sm font-black text-slate-400 uppercase tracking-[0.2em]">
                          <Award size={18} /> Honors
                        </h4>
                        <ul className="space-y-3">
                          {edu.achievements.map((ach, i) => (
                            <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm font-medium">
                              <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0" /> {ach}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="flex items-center gap-2 text-sm font-black text-slate-400 uppercase tracking-[0.2em]">
                          <Book size={18} /> Deep Dives
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {edu.courses.map((course, i) => (
                            <span key={i} className="text-xs font-bold px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-colors">
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Central point for desktop */}
              <div className="w-12 h-12 bg-white dark:bg-slate-950 border-4 border-primary-500 rounded-full z-10 hidden lg:flex items-center justify-center shadow-xl">
                 <div className="w-3 h-3 bg-primary-500 rounded-full animate-ping" />
              </div>

              <div className="flex-1 hidden lg:block" />
            </motion.div>
          );
        })}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-32 p-16 bg-slate-900 dark:bg-white rounded-[4rem] text-center text-white dark:text-slate-900 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/20 blur-[100px]" />
        <h2 className="text-4xl font-black mb-6 relative z-10">Lifelong Learner mindset.</h2>
        <p className="text-slate-400 dark:text-slate-500 max-w-2xl mx-auto text-lg font-medium relative z-10">
          Beyond formal degrees, I dedicate weekly time to reading research papers and contributing to open-source to stay at the bleeding edge of software engineering.
        </p>
      </motion.div>
    </div>
  );
};

export default Academic;
