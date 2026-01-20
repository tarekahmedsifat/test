
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Home: React.FC = () => {
  const titleWords = "Crafting digital experiences with precision and passion.".split(" ");

  return (
    <div className="relative min-h-[70vh] flex flex-col lg:flex-row items-center justify-between py-12 lg:py-20 gap-16">
      {/* Background shapes */}
      <div className="absolute top-0 left-0 -z-10 w-full h-full overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-500/10 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[150px] rounded-full"
        />
      </div>

      <div className="flex-1 space-y-10">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/5 dark:bg-primary-400/5 border border-primary-500/10 rounded-full text-primary-600 dark:text-primary-400 text-xs font-black uppercase tracking-widest"
          >
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            Personal Portfolio 2024
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] text-slate-900 dark:text-white"
          >
            Hello. I'm <br />
            <span className="bg-gradient-to-r from-primary-600 via-indigo-500 to-primary-600 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x">
              {PERSONAL_INFO.name}.
            </span>
          </motion.h1>

          <div className="flex flex-wrap gap-x-3 gap-y-1 max-w-2xl">
            {titleWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                transition={{ delay: 0.6 + (i * 0.05), duration: 0.4 }}
                className="text-2xl md:text-3xl font-bold text-slate-400 dark:text-slate-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors cursor-default"
              >
                {word}
              </motion.span>
            ))}
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="text-lg text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed font-medium"
          >
            {PERSONAL_INFO.bio}
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex flex-wrap gap-6"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/projects" 
              className="flex items-center gap-3 px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black shadow-2xl transition-all"
            >
              My Work
              <ArrowRight size={22} />
            </Link>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/contact" 
              className="flex items-center gap-3 px-10 py-5 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl font-black transition-all"
            >
              Let's Talk
              <Mail size={22} />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
        className="relative group"
      >
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10"
        >
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-[3rem] overflow-hidden border-[12px] border-white dark:border-slate-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] dark:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)]">
            <img 
              src={PERSONAL_INFO.profilePhoto} 
              alt={PERSONAL_INFO.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          
          {/* Floating tags */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 bg-indigo-600 text-white px-5 py-3 rounded-2xl shadow-xl font-bold text-sm rotate-12"
          >
            Senior Engineer
          </motion.div>
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 bg-primary-500 text-white px-5 py-3 rounded-2xl shadow-xl font-bold text-sm -rotate-12"
          >
            AI Specialist
          </motion.div>
        </motion.div>
        
        {/* Background glow behind image */}
        <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-[100px] -z-10 group-hover:bg-primary-500/30 transition-colors duration-500" />
      </motion.div>
    </div>
  );
};

export default Home;
