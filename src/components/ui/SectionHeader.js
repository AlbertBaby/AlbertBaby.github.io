import React from 'react';
import PropTypes from 'prop-types';
import Reveal from './Reveal';

const SectionHeader = ({ id, eyebrow, title, subtitle }) => (
  <Reveal as="header" className="section-header" y={20}>
    <p className="section-header__eyebrow">{eyebrow}</p>
    <h2 id={id} className="section-header__title">
      {title}
    </h2>
    <span className="section-header__rule" aria-hidden="true" />
    {subtitle ? <p className="section-header__subtitle">{subtitle}</p> : null}
  </Reveal>
);

SectionHeader.propTypes = {
  id: PropTypes.string.isRequired,
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

export default SectionHeader;
