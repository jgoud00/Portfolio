import React from 'react';
import { ChevronRight, Globe, Briefcase, Layout, Palette, Code2 } from 'lucide-react';
import ProjectListContainer from './ProjectListContainer';
import ContactForm from './ContactForm';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section" id="about">
        <div className="container">
          <div className="hero-content">
            <div className="glass-icon-wrapper" style={{ marginBottom: '2rem' }}>
              <span style={{ fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.875rem' }}>
                Welcome to my world
              </span>
            </div>
            <h1 className="hero-title">
              Hi, I'm <span className="text-gradient">Jaswanth</span>
              <br />
              Digital Creator & Developer.
            </h1>
            <p className="hero-subtitle">
              I specialize in crafting premium, dynamic web experiences using modern technologies. 
              Bringing ideas to life through elegant code and stunning design.
            </p>
            <div className="flex gap-4">
              <a href="#projects" className="glass-btn primary">
                View My Work <ChevronRight size={20} />
              </a>
              <div className="flex gap-2">
                <a href="#" className="glass-btn icon-btn" aria-label="GitHub">
                  <Globe size={20} />
                </a>
                <a href="#" className="glass-btn icon-btn" aria-label="LinkedIn">
                  <Briefcase size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24" id="skills">
        <div className="container">
          <h2 className="section-title">What I <span className="text-gradient">Do</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card skill-card">
              <div className="glass-icon-wrapper">
                <Layout size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Frontend Development</h3>
              <p className="text-secondary">
                Building responsive, accessible, and highly interactive user interfaces using React, Vue, and modern CSS frameworks.
              </p>
            </div>
            <div className="glass-card skill-card">
              <div className="glass-icon-wrapper">
                <Palette size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">UI/UX Design</h3>
              <p className="text-secondary">
                Crafting beautiful, intuitive experiences with glassmorphism, dynamic animations, and thoughtful interactions.
              </p>
            </div>
            <div className="glass-card skill-card">
              <div className="glass-icon-wrapper">
                <Code2 size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Clean Code</h3>
              <p className="text-secondary">
                Writing scalable, maintainable, and highly performant code following industry best practices and standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24" id="projects">
        <div className="container">
          <ProjectListContainer />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24" id="contact" style={{ textAlign: 'center' }}>
        <div className="container">
          <ContactForm />
        </div>
      </section>
    </>
  );
};

export default Home;
