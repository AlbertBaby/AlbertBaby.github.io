import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import NeonButton from '../ui/NeonButton';
import CountUp from '../ui/CountUp';
import Icon from '../ui/Icon';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { PROFILE, STATS, TYPING_PHRASES, yearsOfExperience } from '../../data/profile';

const EASE = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

const Hero = () => {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const years = yearsOfExperience();
  const typingSequence = TYPING_PHRASES.flatMap((phrase) => [phrase, 2200]);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <motion.p className="hero__eyebrow" {...rise(0.05)}>
          <span className="hero__eyebrow-dot" aria-hidden="true" />
          {PROFILE.eyebrow}
        </motion.p>

        <motion.h1 id="hero-title" className="hero__name gradient-text" {...rise(0.15)}>
          {PROFILE.name}
        </motion.h1>

        <motion.p className="hero__role" {...rise(0.25)}>
          {PROFILE.title}
        </motion.p>

        <motion.div className="hero__typing" {...rise(0.35)}>
          <span className="hero__typing-prefix">Specialized in</span>
          <span className="hero__typing-text" aria-live="off">
            {reduceMotion ? (
              TYPING_PHRASES[0]
            ) : (
              <TypeAnimation sequence={typingSequence} wrapper="span" speed={55} repeat={Infinity} cursor />
            )}
          </span>
        </motion.div>

        <motion.div className="hero__cta" {...rise(0.45)}>
          <NeonButton href="#projects" variant="primary" size="lg" icon="arrow-down" className="neon--always">
            View Projects
          </NeonButton>
          <NeonButton href="#contact" variant="ghost" size="lg" icon="mail">
            Contact Me
          </NeonButton>
        </motion.div>

        <ul className="hero__stats" aria-label="Career highlights">
          {STATS.map((stat, index) => (
            <GlassCard
              as="li"
              key={stat.id}
              className="stat"
              reveal={{ delay: 0.55 + index * 0.1, y: 20 }}
              spotlight={false}
            >
              <span className="stat__value gradient-text">
                <CountUp to={stat.id === 'years' ? years : stat.value} suffix={stat.suffix} />
              </span>
              <span className="stat__label">{stat.label}</span>
            </GlassCard>
          ))}
        </ul>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to the About section">
        <Icon name="arrow-down" size={18} />
      </a>
    </section>
  );
};

export default Hero;
