import React from 'react';
import Section from '../layout/Section';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import NeonButton from '../ui/NeonButton';
import Chip from '../ui/Chip';
import { PROJECTS } from '../../data/projects';

const Projects = () => (
  <Section id="projects" titleId="projects-title">
    <SectionHeader id="projects-title" eyebrow="04 / Projects" title="Projects" />
    <ul className="projects__grid">
      {PROJECTS.map((project, index) => (
        <GlassCard
          as="li"
          key={project.name}
          reveal={{ delay: (index % 3) * 0.08 }}
          neon="hover"
          tilt
          className="project-card"
        >
          <h3 className="project-card__title">{project.name}</h3>
          <p className="project-card__desc">{project.description}</p>

          <div className="project-card__block">
            <h4 className="project-card__label">Technologies</h4>
            <ul className="chip-list">
              {project.technologies.map((tech) => (
                <Chip as="li" key={tech} tone="cyan" size="sm">
                  {tech}
                </Chip>
              ))}
            </ul>
          </div>

          {project.features ? (
            <div className="project-card__block">
              <h4 className="project-card__label">Key Features</h4>
              <ul className="project-card__features">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.githubLink ? (
            <NeonButton href={project.githubLink} variant="ghost" icon="github" external className="project-card__cta">
              View on GitHub
            </NeonButton>
          ) : null}
        </GlassCard>
      ))}
    </ul>
  </Section>
);

export default Projects;
