import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Database, Terminal, Cpu, Globe } from 'lucide-react';

const SkillCategory = ({ title, icon: Icon, skills, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="p-8 solid-card hover:border-zinc-400 hover:shadow-md transition-all group"
  >
    <div className="w-12 h-12 rounded-none bg-orange-50 border border-orange-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="text-orange-600" size={24} />
    </div>
    <h3 className="text-xl font-bold mb-4 text-zinc-900">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span 
          key={skill} 
          className="px-3 py-1 bg-white border border-zinc-200 rounded-none text-sm text-zinc-600 hover:text-orange-600 hover:border-orange-500 transition-colors font-medium shadow-sm"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const skillGroups = [
    {
      title: "UI/UX Design",
      icon: Layout,
      skills: ["Figma", "Canva", "Wireframing", "Prototyping", "User Flow", "Mobile UI"]
    },
    {
      title: "Frontend Tech",
      icon: Globe,
      skills: ["React.js", "JavaScript", "Tailwind CSS", "Bootstrap", "HTML/CSS"]
    },
    {
      title: "Languages & DB",
      icon: Database,
      skills: ["Python", "Java", "C", "MySQL", "Firebase"]
    },
    {
      title: "Developer Tools",
      icon: Terminal,
      skills: ["Git", "GitHub", "VS Code", "PowerPoint"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-zinc-100 border-y border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-4 text-zinc-900 tracking-tight">Technical <span className="text-accent">Skillset</span></h2>
          <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
            A comprehensive overview of my technological expertise and the tools I use to bring ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, index) => (
            <SkillCategory 
              key={group.title} 
              {...group} 
              delay={index * 0.1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
