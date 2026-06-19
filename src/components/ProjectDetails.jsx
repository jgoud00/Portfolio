import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const ProjectDetails = () => {
  const { id } = useParams();

  // In a real app, you would fetch the project data based on the ID.
  // For now, we just show a placeholder using the ID.
  
  return (
    <section className="py-24">
      <div className="container">
        <Link to="/" className="glass-btn mb-8 inline-flex items-center gap-2" style={{ padding: '0.5rem 1rem' }}>
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <div className="glass-card" style={{ padding: '3rem' }}>
          <h2 className="text-3xl font-bold mb-4">Project Details (ID: {id})</h2>
          <p className="text-secondary text-lg mb-8">
            This is a dynamic route demonstrating React Router's capability to read URL parameters.
            You are viewing the details for project {id}.
          </p>
          <div className="p-8 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}>
            <h3 className="text-xl font-semibold mb-4">Project Overview</h3>
            <p className="text-secondary">
              Detailed case study, screenshots, and technical challenges overcome would go here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
