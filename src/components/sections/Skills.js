import React from 'react';
import Section from '../layout/Section';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import Chip from '../ui/Chip';
import Icon from '../ui/Icon';
import { SKILL_CATEGORIES } from '../../data/skills';

const TONES = ['cyan', 'violet', 'pink'];

const Skills = () => (
  <Section id="skills" titleId="skills-title">
    <SectionHeader id="skills-title" eyebrow="02 / Skills" title="Skills" />
    <ul className="skills__grid">
      {SKILL_CATEGORIES.map((group, index) => (
        <GlassCard
          as="li"
          key={group.category}
          reveal={{ delay: (index % 3) * 0.08 }}
          neon="hover"
          className="skill-card"
        >
          <div className="skill-card__head">
            <span className="icon-badge">
              <Icon name={group.icon} size={20} />
            </span>
            <h3 className="skill-card__title">{group.category}</h3>
          </div>
          <ul className="chip-list">
            {group.skills.map((skill) => (
              <Chip as="li" key={skill} tone={TONES[index % TONES.length]}>
                {skill}
              </Chip>
            ))}
          </ul>
        </GlassCard>
      ))}
    </ul>
  </Section>
);

export default Skills;
