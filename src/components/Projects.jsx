import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import { Github } from './Icons';

const ProjectCard = ({ title, description, tags, github, live, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="group relative"
  >
    <div className="relative h-full solid-card p-8 flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-orange-50 rounded-none border border-orange-100">
          <Code className="text-orange-600" size={24} />
        </div>
        <div className="flex space-x-4">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-900 transition-colors">
              <Github size={20} />
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-900 transition-colors">
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
      
      <h3 className="text-2xl font-bold mb-4 text-zinc-900 group-hover:text-orange-600 transition-colors">{title}</h3>
      <p className="text-zinc-600 mb-8 flex-grow leading-relaxed">
        {description}
      </p>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag) => (
          <span key={tag} className="text-xs font-bold uppercase tracking-wider px-2 py-1 bg-zinc-100 text-zinc-600">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects = [
    {
      title: "Smart Resume Builder",
      description: "A modern web application enabling users to create professional, ATS-compliant resumes with real-time preview, structured forms, and native PDF export.",
      tags: ["React.js", "Tailwind CSS", "Vite", "JavaScript"],
      github: "https://github.com/mansi-sin/Resume_builder_offline.git",
      live: "https://resume-builder-offline-pkvc3ssvi-mansi-singhs-projects-9d711741.vercel.app/"
    },
    {
      title: "E-Commerce Fashion App UI Design",
      description: "Designed a complete mobile e-commerce application featuring onboarding, authentication, product discovery, cart management, checkout, and profile management screens.",
      tags: ["Figma", "UI/UX", "Mobile UI", "Prototyping"],
      github: null,
      live: "https://www.figma.com/proto/PxgcnTtLaS7X8WtkB8v00i/webdesigning-project?node-id=150-2&t=j7qiJnHCsif0nXFE-1"
    },
    {
      title: "ModNest - Furniture Landing Page UI",
      description: "Designed a modern furniture e-commerce landing page focusing on visual hierarchy, user-centered web experiences, hero banners, and promotional sections.",
      tags: ["Figma", "Web Design", "UI/UX"],
      github: null,
      live: "https://www.figma.com/proto/PxgcnTtLaS7X8WtkB8v00i/webdesigning-project?node-id=172-2&t=j7qiJnHCsif0nXFE-1"
    },
    {
      title: "FoodGo - Food Ordering Mobile App UI",
      description: "Designed a complete mobile food ordering application in Figma, including Login, Home, Food Listing, Customer Support Chat, and Success screens with seamless navigation.",
      tags: ["Figma", "Wireframing", "Mobile UI", "Prototyping"],
      github: null,
      live: "https://www.figma.com/proto/PxgcnTtLaS7X8WtkB8v00i/webdesigning-project?node-id=0-1&t=j7qiJnHCsif0nXFE-1"
    },
    {
      title: "SarvaVaidya - HealthCare Platform",
      description: "Frontend Developer for a 36-hour hackathon project. Built responsive UI, dashboards, appointment pages, and integrated APIs for smooth functionality.",
      tags: ["React.js", "Frontend", "API Integration"],
      github: "https://github.com/mansi-sin",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="text-left">
            <h2 className="text-5xl font-black mb-4 text-zinc-900 tracking-tight">Featured <span className="text-accent">Projects</span></h2>
            <p className="text-zinc-600 max-w-xl text-lg">
              A selection of my recent work, ranging from complex interactive tools to sleek e-commerce interfaces.
            </p>
          </div>
          <a href="https://github.com/mansi-sin" target="_blank" rel="noopener noreferrer" className="nav-link flex items-center space-x-2">
            <span>View All Repositories</span>
            <ExternalLink size={18} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.title} 
              {...project} 
              delay={index * 0.1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
