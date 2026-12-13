import React, { useEffect, useRef, useState } from 'react';
import Section from '../layout/Section';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import NeonButton from '../ui/NeonButton';
import Icon from '../ui/Icon';
import { CONTACT_LINKS, EMAIL } from '../../data/contact';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      // Clipboard access can be denied; the mailto link above still works.
    }
  };

  return (
    <Section id="contact" titleId="contact-title">
      <SectionHeader
        id="contact-title"
        eyebrow="06 / Contact"
        title="Contact"
        subtitle="Have a project, a question or a testing challenge? Reach out through any of these."
      />
      <ul className="contact__grid">
        {CONTACT_LINKS.map((link, index) => (
          <GlassCard
            as="li"
            key={link.id}
            reveal={{ delay: index * 0.08 }}
            neon="hover"
            className="contact-card"
          >
            <a
              className="contact-card__link"
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="icon-badge icon-badge--lg">
                <Icon name={link.icon} size={24} />
              </span>
              <span className="contact-card__text">
                <span className="contact-card__label">{link.label}</span>
                <span className="contact-card__value">{link.value}</span>
              </span>
              <Icon name="arrow-up-right" size={20} className="contact-card__arrow" />
              {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </a>
          </GlassCard>
        ))}
      </ul>

      <div className="contact__actions">
        <NeonButton variant="ghost" icon={copied ? 'check' : 'copy'} onClick={copyEmail}>
          {copied ? 'Email copied' : 'Copy email address'}
        </NeonButton>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? 'Email address copied to clipboard' : ''}
        </span>
      </div>
    </Section>
  );
};

export default Contact;
