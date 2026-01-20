
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../constants';
import SectionHeader from '../components/SectionHeader';

const Experience: React.FC = () => {
  return (
    <div className="py-12">
      <SectionHeader 
        title="Work History" 
        subtitle="A chronological journey through my professional contributions and leadership roles." 
      />

      <div className="max-w-4xl mx-auto space-y-10 mt-16">
        {EXPERIENCES.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -30, rotateX: 20 }}
            whileInView={{ opacity: 1, x: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ 
              delay: index * 0.15, 
              duration: 0.8, 
              ease: [0.23, 1, 0.32, 1] 
            }}
            className="group relative"
          >
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-none hover:border-primary-500 transition-all duration-500">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                <div className="flex gap-6">
                  <div className="w-20 h-20 bg-primary-500/10 rounded-[2rem] flex items-center justify-center text-primary-600 flex-shrink-0 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500">
                    <Briefcase size={36} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-black text-lg">
                      {exp.company}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap md:flex-col items-start md:items-end gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm font-bold text-slate-500 dark:text-slate-400">
                    <Calendar size={18} className="text-primary-500" />
                    {exp.period}
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm font-bold text-slate-500 dark:text-slate-400">
                    <MapPin size={18} className="text-primary-500" />
                    {exp.location}
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Key Contributions</h4>
                <div className="grid grid-cols-1 md:grid-cols-1 gap-5">
                  {exp.responsibilities.map((resp, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: (index * 0.15) + (i * 0.1) }}
                      className="flex items-start gap-4 p-4 hover:bg-primary-500/5 dark:hover:bg-primary-500/10 rounded-2xl transition-colors"
                    >
                      <CheckCircle2 size={20} className="text-primary-500 mt-1 flex-shrink-0" />
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                        {resp}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
