import React from 'react';
import Section from '../layout/Section';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import Chip from '../ui/Chip';
import Icon from '../ui/Icon';
import { EDUCATION } from '../../data/education';

const Education = () => (
  <Section id="education" titleId="education-title">
    <SectionHeader id="education-title" eyebrow="05 / Education" title="Education" />
    <ul className="education__list">
      {EDUCATION.map((entry) => (
        <GlassCard as="li" key={entry.institution} reveal neon="hover" className="education-card">
          <span className="icon-badge icon-badge--lg">
            <Icon name="graduation" size={26} />
          </span>
          <div className="education-card__body">
            <h3 className="education-card__school">{entry.institution}</h3>
            <p className="education-card__degree">{entry.degree}</p>
            <Chip tone="violet" size="sm">
              {entry.duration}
            </Chip>
          </div>
        </GlassCard>
      ))}
    </ul>
  </Section>
);

export default Education;
