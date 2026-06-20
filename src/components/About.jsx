import React from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="relative aspect-square overflow-hidden border border-zinc-200 shadow-xl">
              <img 
                src="/mansi pic.jpg" 
                alt="Mansi Singh" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 hover:scale-100"
              />
            </div>
            {/* Experience Box */}
            <div className="absolute -bottom-6 -right-6 p-6 solid-card shadow-xl">
              <span className="text-4xl font-black text-orange-600">1+</span>
              <p className="text-zinc-600 text-sm font-bold uppercase tracking-wider mt-2">Years of<br />Experience</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-black mb-8 text-zinc-900 tracking-tight">
              Fusing <span className="text-accent">Design</span> & <span className="text-accent">Code</span>
            </h2>
            <div className="space-y-6 text-zinc-600 text-lg leading-relaxed font-light">
              <p>
                I am a detail-oriented frontend developer with a passion for blending design and technology to create intuitive and responsive web applications. My expertise lies in crafting clean, efficient code and translating complex requirements into user-friendly digital experiences.
              </p>
              <p>
                Currently, I am deepening my expertise in full-stack development, working with the MERN stack to build end-to-end solutions. I am a lifelong learner, always eager to embrace new challenges and technologies to deliver high-quality, scalable products.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <h3 className="text-2xl font-bold text-zinc-900">Education</h3>
              <div className="p-6 solid-card border-l-4 border-l-orange-600">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold text-zinc-900">BCA - CGPA 9.5</h4>
                  <span className="text-sm font-bold text-orange-600">Aug 2024 – Present</span>
                </div>
                <p className="text-zinc-600 font-medium">Institute of Information Technology and Management (GGSIPU)</p>
                <p className="text-zinc-500 text-sm mt-1">New Delhi, India</p>
              </div>
              <div className="p-6 solid-card border-l-4 border-l-zinc-300">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold text-zinc-900">Class 12 (CBSE)</h4>
                  <span className="text-sm font-bold text-zinc-500">2024</span>
                </div>
                <p className="text-zinc-600 font-medium">Commerce with Mathematics</p>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-6">
              <motion.a
                href="/Mansi singh resume2.pdf"
                download="Mansi_Singh_Resume.pdf"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center space-x-2 px-6 py-4 bg-white border-2 border-zinc-900 text-zinc-900 font-bold rounded-none hover:bg-zinc-100 transition-all cursor-pointer inline-flex"
              >
                <Download size={20} className="text-orange-600" />
                <span>Download Resume</span>
              </motion.a>
              
              <div className="flex items-center space-x-6">
                <a href="#" className="nav-link flex items-center space-x-2 text-sm">
                  <span>View Certifications</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
