import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './Icons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-zinc-200 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <p className="text-2xl font-extrabold text-zinc-900 tracking-tight mb-2">Mansi Singh</p>
          <p className="text-zinc-500 text-sm font-medium">© 2025 All Rights Reserved.</p>
        </div>

        <div className="flex space-x-6">
          <a href="https://github.com/mansi-sin" target="_blank" rel="noopener noreferrer" className="p-3 solid-card hover:border-orange-500 transition-colors group">
            <Github size={20} className="text-zinc-600 group-hover:text-orange-600" />
          </a>
          <a href="https://www.linkedin.com/in/mansi-singh-20dev24/" target="_blank" rel="noopener noreferrer" className="p-3 solid-card hover:border-orange-500 transition-colors group">
            <Linkedin size={20} className="text-zinc-600 group-hover:text-orange-600" />
          </a>
          <a href="mailto:mansisingh.gita@gmail.com" className="p-3 solid-card hover:border-orange-500 transition-colors group">
            <Mail size={20} className="text-zinc-600 group-hover:text-orange-600" />
          </a>
        </div>

        <button
          onClick={scrollToTop}
          className="p-4 bg-zinc-900 border border-zinc-900 rounded-none text-white hover:bg-orange-600 hover:border-orange-600 transition-all group shadow-sm"
        >
          <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
