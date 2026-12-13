import React from 'react';
import Section from '../layout/Section';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import Icon from '../ui/Icon';
import { ABOUT, FOCUS_AREAS, yearsOfExperience } from '../../data/profile';

const About = () => (
  <Section id="about" titleId="about-title">
    <SectionHeader id="about-title" eyebrow="01 / About" title="About Me" />
    <div className="about__grid">
      <GlassCard reveal neon="hover" className="about__summary">
        <p className="about__lead">{ABOUT.summary(yearsOfExperience())}</p>
        <p className="about__highlight">{ABOUT.highlight}</p>
      </GlassCard>

      <GlassCard reveal={{ delay: 0.15 }} className="about__focus">
        <h3 className="about__focus-title">Current focus</h3>
        <ul className="about__focus-list">
          {FOCUS_AREAS.map((area) => (
            <li key={area.label}>
              <span className="about__focus-icon">
                <Icon name={area.icon} size={18} />
              </span>
              {area.label}
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  </Section>
);

export default About;
