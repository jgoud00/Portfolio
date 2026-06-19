import React, { useState } from 'react';
import ProjectList from './ProjectList';
import { Globe, Layout, MessageCircle, Palette } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: "Aura E-Commerce",
    category: "Web",
    description: "A next-gen shopping experience built with React and Three.js for interactive 3D product viewing.",
    tags: ["React", "Three.js", "CSS"],
    gradient: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    icon: <Globe size={48} color="#fff" />
  },
  {
    id: 2,
    title: "Nexus Dashboard",
    category: "App",
    description: "A dark-mode financial analytics dashboard with real-time charts and glassmorphism UI elements.",
    tags: ["Vite", "Chart.js", "React"],
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    icon: <Layout size={48} color="#fff" />
  },
  {
    id: 3,
    title: "Synth AI Chat",
    category: "AI",
    description: "An AI-powered messaging application featuring intelligent typing suggestions and clean user interfaces.",
    tags: ["React", "OpenAI", "Node.js"],
    gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    icon: <MessageCircle size={48} color="#fff" />
  },
  {
    id: 4,
    title: "Lumina Studio",
    category: "Design",
    description: "A portfolio template for creative professionals to showcase their design work in a stunning way.",
    tags: ["React", "Framer Motion", "Vite"],
    gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    icon: <Palette size={48} color="#fff" />
  }
];

const categories = ['All', 'Web', 'App', 'AI', 'Design'];

const ProjectListContainer = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <div>
      <div className="flex-col items-center mb-12">
        <h2 className="section-title mb-4">Featured <span className="text-gradient">Projects</span></h2>
        <p className="text-secondary text-center max-w-2xl mx-auto mb-8">
          Explore some of my latest work. From cutting-edge web apps to intuitive UI designs, every project is crafted with passion.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`glass-btn ${filter === cat ? 'primary' : ''}`}
              style={{ padding: '0.5rem 1.5rem' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <ProjectList projects={filteredProjects} />
    </div>
  );
};

export default ProjectListContainer;
