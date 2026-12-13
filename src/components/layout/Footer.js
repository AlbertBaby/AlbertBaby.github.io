import React from 'react';
import Icon from '../ui/Icon';
import { PROFILE } from '../../data/profile';
import { CONTACT_LINKS } from '../../data/contact';

const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <p className="footer__copy">
        &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React.
      </p>
      <ul className="footer__social" aria-label="Social links">
        {CONTACT_LINKS.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              aria-label={link.label}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon name={link.icon} size={18} />
            </a>
          </li>
        ))}
      </ul>
      <a href="#home" className="footer__top">
        Back to top <Icon name="arrow-up" size={16} />
      </a>
    </div>
  </footer>
);

export default Footer;
