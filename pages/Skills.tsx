
import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';
import SectionHeader from '../components/SectionHeader';

const Skills: React.FC = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <div className="py-8">
      <SectionHeader 
        title="Technical Expertise" 
        subtitle="A snapshot of my core technical competencies and specialized tools." 
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-20">
        {categories.map((cat, idx) => (
          <motion.div 
            key={cat}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
          >
            <h3 className="text-2xl font-black mb-10 flex items-center gap-4">
              <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-indigo-600 text-white flex items-center justify-center text-lg font-bold">
                0{idx + 1}
              </span>
              <span className="uppercase tracking-[0.1em] text-slate-900 dark:text-white">{cat}</span>
            </h3>
            <div className="space-y-8">
              {SKILLS.filter(s => s.category === cat).map((skill, i) => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary-500 transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-sm font-black text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-2 py-0.5 rounded">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                      className="h-full bg-gradient-to-r from-primary-600 to-indigo-500 rounded-full relative"
                    >
                      {/* Inner Shine */}
                      <motion.div 
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-20"
                      />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Tools Section */}
      <div className="mt-32 p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[3rem] shadow-xl overflow-hidden relative">
        <div className="absolute inset-0 bg-primary-500/5 -z-0"></div>
        <h3 className="text-3xl font-bold mb-12 text-center relative z-10">Modern Workflow</h3>
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 relative z-10">
          {['VS Code', 'Git', 'Docker', 'Postman', 'Figma', 'Linux', 'Slack', 'Vercel', 'Jira'].map((tool, i) => (
            <motion.span 
              key={tool}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              whileHover={{ scale: 1.2, color: '#0ea5e9', rotate: [0, -5, 5, 0] }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-2xl font-black text-slate-300 dark:text-slate-700 transition-all cursor-pointer select-none"
            >
              {tool}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
