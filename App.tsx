
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home as HomeIcon, 
  BookOpen, 
  Layers, 
  Cpu, 
  Briefcase, 
  FileText, 
  Mail, 
  Sun, 
  Moon, 
  Menu, 
  X,
  Github,
  Linkedin,
  Twitter
} from 'lucide-react';

import HomePage from './pages/Home';
import AcademicPage from './pages/Academic';
import ProjectsPage from './pages/Projects';
import SkillsPage from './pages/Skills';
import ExperiencePage from './pages/Experience';
import ResumePage from './pages/Resume';
import ContactPage from './pages/Contact';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navLinks = [
    { path: '/', label: 'Home', icon: <HomeIcon size={18} /> },
    { path: '/academic', label: 'Academic', icon: <BookOpen size={18} /> },
    { path: '/projects', label: 'Projects', icon: <Layers size={18} /> },
    { path: '/skills', label: 'Skills', icon: <Cpu size={18} /> },
    { path: '/experience', label: 'Experience', icon: <Briefcase size={18} /> },
    { path: '/resume', label: 'Resume', icon: <FileText size={18} /> },
    { path: '/contact', label: 'Contact', icon: <Mail size={18} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-500 overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="text-2xl font-black bg-gradient-to-r from-primary-600 to-indigo-500 bg-clip-text text-transparent tracking-tighter">
              AR.
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all relative ${
                    location.pathname === link.path
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {location.pathname === link.path && (
                    <motion.div 
                      layoutId="nav-glow"
                      className="absolute inset-0 bg-primary-500/10 dark:bg-primary-400/10 rounded-full -z-10"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.icon}
                  {link.label}
                </Link>
              ))}
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2" />
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-2">
               <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'circOut' }}
              className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-4 px-4 py-4 rounded-2xl text-lg font-bold ${
                      location.pathname === link.path
                        ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 shadow-inner'
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow relative">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper mode="reveal"><HomePage /></PageWrapper>} />
            <Route path="/academic" element={<PageWrapper mode="slide"><AcademicPage /></PageWrapper>} />
            <Route path="/projects" element={<PageWrapper mode="pop"><ProjectsPage /></PageWrapper>} />
            <Route path="/skills" element={<PageWrapper mode="fade"><SkillsPage /></PageWrapper>} />
            <Route path="/experience" element={<PageWrapper mode="stagger"><ExperiencePage /></PageWrapper>} />
            <Route path="/resume" element={<PageWrapper mode="unfold"><ResumePage /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper mode="zoom"><ContactPage /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center space-x-8 mb-10">
            {[
              { icon: <Github size={24} />, href: 'https://github.com', label: 'Github' },
              { icon: <Linkedin size={24} />, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: <Twitter size={24} />, href: 'https://twitter.com', label: 'Twitter' }
            ].map((social) => (
              <motion.a 
                key={social.label}
                href={social.href}
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-slate-400 hover:text-primary-500 transition-colors bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
          <p className="text-slate-400 text-sm font-medium tracking-wide">
            DESIGNED & DEVELOPED BY <span className="text-slate-900 dark:text-slate-200 font-bold">ALEX RIVERA</span> • 2024
          </p>
        </div>
      </footer>
    </div>
  );
};

const PageWrapper: React.FC<{ children: React.ReactNode, mode: string }> = ({ children, mode }) => {
  const variants = {
    reveal: {
      initial: { opacity: 0, y: 40, scale: 0.95 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: -40, scale: 1.05 }
    },
    slide: {
      initial: { opacity: 0, x: 100 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -100 }
    },
    pop: {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 1.2 }
    },
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    stagger: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 }
    },
    unfold: {
      initial: { opacity: 0, rotateX: 45, transformOrigin: 'top' },
      animate: { opacity: 1, rotateX: 0 },
      exit: { opacity: 0, rotateX: -45 }
    },
    zoom: {
      initial: { opacity: 0, scale: 1.5 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.5 }
    }
  };

  const currentVariant = variants[mode as keyof typeof variants] || variants.reveal;

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={currentVariant}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="p-4 md:p-12 max-w-7xl mx-auto w-full perspective-1000"
    >
      {children}
    </motion.div>
  );
};

export default App;
