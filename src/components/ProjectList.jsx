import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProjectList = ({ projects }) => {
  return (
    <div className="grid md:grid-cols-2 gap-8 project-gallery">
      {projects.map((project) => (
        <div key={project.id} className="glass-card project-card flex-col" style={{ padding: '1.5rem', overflow: 'hidden' }}>
          <div className="project-image-container" style={{ 
              background: project.gradient,
            }}>
            <div className="project-icon-overlay">
              {project.icon}
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-6 mb-2">
            <h3 className="text-xl font-bold">{project.title}</h3>
            <span className="text-xs font-bold" style={{ color: 'var(--accent-color)' }}>{project.category}</span>
          </div>
          
          <p className="text-secondary mb-6 flex-grow">
            {project.description}
          </p>
          
          <div className="flex justify-between items-center mt-auto pt-4 border-t border-glass">
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <Link to={`/project/${project.id}`} className="glass-btn icon-btn" aria-label="View Project Details" style={{ padding: '0.5rem' }}>
              <ExternalLink size={18} />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;
