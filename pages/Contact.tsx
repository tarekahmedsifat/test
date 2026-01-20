
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Github, Linkedin, Twitter } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  const contactMethods = [
    { icon: <Mail size={20} />, label: 'Email', value: 'alex.rivera@example.com', link: 'mailto:alex.rivera@example.com' },
    { icon: <Phone size={20} />, label: 'Phone', value: '+1 (555) 123-4567', link: 'tel:+15551234567' },
    { icon: <MapPin size={20} />, label: 'Location', value: 'San Francisco, CA', link: '#' },
  ];

  return (
    <div className="py-8">
      <SectionHeader 
        title="Get In Touch" 
        subtitle="Interested in collaborating or just want to say hi? My inbox is always open!" 
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info & Socials */}
        <div className="space-y-12">
          <div className="space-y-8">
            {contactMethods.map((method, i) => (
              <motion.a
                key={i}
                href={method.link}
                whileHover={{ x: 10 }}
                className="flex items-center gap-6 group"
              >
                <div className="w-14 h-14 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                  {method.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">{method.label}</h4>
                  <p className="text-lg font-medium text-slate-900 dark:text-white">{method.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="pt-12 border-t border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Social Ecosystem</h4>
            <div className="flex gap-4">
              {[
                { icon: <Github />, color: 'hover:bg-slate-900', link: 'https://github.com' },
                { icon: <Linkedin />, color: 'hover:bg-blue-700', link: 'https://linkedin.com' },
                { icon: <Twitter />, color: 'hover:bg-sky-500', link: 'https://twitter.com' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  className={`w-12 h-12 flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 ${social.color} hover:text-white transition-all duration-300`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Mini Map Placeholder */}
          <div className="aspect-video w-full rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 border-4 border-white dark:border-slate-900 shadow-xl relative group">
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/800/400')] bg-cover bg-center grayscale opacity-50 group-hover:grayscale-0 transition-all duration-700"></div>
            <div className="absolute inset-0 bg-primary-600/10 group-hover:bg-transparent transition-colors"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
               <div className="relative">
                  <MapPin size={48} className="text-primary-600 animate-bounce" />
                  <div className="w-12 h-3 bg-slate-900/20 rounded-full blur-[2px] mx-auto"></div>
               </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 md:p-12 rounded-[2rem] shadow-2xl space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-bold text-slate-700 dark:text-slate-300">Your Full Name</label>
              <input
                id="name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="John Doe"
                className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder:text-slate-400 dark:text-white"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
              <input
                id="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="john@example.com"
                className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder:text-slate-400 dark:text-white"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-bold text-slate-700 dark:text-slate-300">Message Content</label>
              <textarea
                id="message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder:text-slate-400 dark:text-white"
              ></textarea>
            </div>

            <button
              disabled={isSubmitting || isSent}
              className={`w-full flex items-center justify-center gap-3 px-8 py-4 ${
                isSent ? 'bg-green-500' : 'bg-primary-600 hover:bg-primary-700'
              } text-white rounded-xl font-bold shadow-lg transition-all transform active:scale-95 disabled:opacity-70`}
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : isSent ? (
                <>Message Sent! ✨</>
              ) : (
                <>
                  <Send size={20} /> Send Message
                </>
              )}
            </button>
            <p className="text-center text-xs text-slate-400">
              I usually respond within 24-48 business hours.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
