/**
 * Gallery/Projects section component
 * Follows Single Responsibility Principle - handles only projects display
 */

import { useState, useEffect } from 'react';
import { getFeaturedProjects } from '../../../services/modificationsService';
import { Section } from '../../ui/Section';
import { Card } from '../../ui/Card';
import './Gallery.css';

/**
 * Gallery section displaying featured projects
 */
export const Gallery = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const data = await getFeaturedProjects();
        setProjects(data);
      } catch (err) {
        setError(err.message || 'Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <Section id="projects" title="Featured Projects" subtitle="Our Latest Work">
        <div className="gallery__loading">Loading projects...</div>
      </Section>
    );
  }

  if (error) {
    return (
      <Section id="projects" title="Featured Projects" subtitle="Our Latest Work">
        <div className="gallery__error">Error: {error}</div>
      </Section>
    );
  }

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Transforming Dreams into Reality"
      backgroundColor="dark"
    >
      <div className="gallery__grid">
        {projects.map(project => (
          <Card key={project.id} className="gallery__card">
            <div className="gallery__card-image">
              <div className="gallery__card-placeholder">
                <span>🚗</span>
              </div>
              <div className="gallery__card-overlay">
                <span className="gallery__card-year">{project.year}</span>
              </div>
            </div>
            <div className="gallery__card-content">
              <h3 className="gallery__card-title">{project.title}</h3>
              <p className="gallery__card-description">{project.description}</p>
              <div className="gallery__card-tags">
                {project.modifications.map((mod, index) => (
                  <span key={index} className="gallery__card-tag">
                    {mod}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};

