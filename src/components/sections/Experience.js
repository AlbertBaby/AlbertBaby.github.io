import React from 'react';
import Section from '../layout/Section';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import Chip from '../ui/Chip';
import { EXPERIENCE } from '../../data/experience';

/** Wraps numeric results (40%, 3x, 10+) in <strong> so they glow in the timeline. `\b` keeps "E2E" intact. */
const withMetrics = (text) =>
  text.split(/\b(\d+(?:%|x|\+)?)/g).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={`${part}-${index}`} className="metric">
        {part}
      </strong>
    ) : (
      part
    )
  );

const Experience = () => (
  <Section id="experience" titleId="experience-title">
    <SectionHeader id="experience-title" eyebrow="03 / Experience" title="Professional Experience" />
    <ol className="timeline">
      {EXPERIENCE.map((job) => (
        <li key={`${job.company}-${job.duration}`} className={`timeline__item${job.current ? ' is-current' : ''}`}>
          <span className="timeline__node" aria-hidden="true" />
          <GlassCard reveal neon="hover" className="timeline__card">
            <div className="timeline__head">
              <h3 className="timeline__company">{job.company}</h3>
              <Chip tone={job.current ? 'cyan' : 'neutral'} size="sm">
                {job.current ? <span className="live-dot" aria-hidden="true" /> : null}
                {job.duration}
              </Chip>
            </div>
            <p className="timeline__position">{job.position}</p>
            <ul className="timeline__list">
              {job.achievements.map((item) => (
                <li key={item}>{withMetrics(item)}</li>
              ))}
            </ul>
          </GlassCard>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
