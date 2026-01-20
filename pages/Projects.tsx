
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Filter } from 'lucide-react';
import { PROJECTS } from '../constants';
import SectionHeader from '../components/SectionHeader';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Web' | 'AI' | 'Mobile'>('All');
  const categories: ('All' | 'Web' | 'AI' | 'Mobile')[] = ['All', 'Web', 'AI', 'Mobile'];

  const filteredProjects = PROJECTS.filter(p => filter === 'All' || p.category === filter);

  return (
    <div className="py-8">
      <SectionHeader 
        title="Featured Projects" 
        subtitle="A collection of my recent work across various domains including AI, Web, and Mobile Development." 
      />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 mb-10">
        <span className="text-slate-500 flex items-center gap-2 font-medium">
          <Filter size={18} /> Filter by:
        </span>
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode='popLayout'>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col hover:shadow-xl transition-all hover:border-primary-500/50"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-xs font-bold rounded-full shadow-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-[10px] font-bold uppercase tracking-wider rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex gap-4">
                    {project.githubUrl && (
                      <a href={project.githubUrl} className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                        <Github size={20} />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a href={project.demoUrl} className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                  <button className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline">
                    Learn More
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Projects;
