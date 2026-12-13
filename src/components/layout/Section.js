import React from 'react';
import PropTypes from 'prop-types';

/** Page section: anchor target, landmark name from its heading, and the shared container. */
const Section = ({ id, titleId, className = '', children }) => (
  <section id={id} aria-labelledby={titleId} className={`section section--${id} ${className}`.trim()}>
    <div className="container">{children}</div>
  </section>
);

Section.propTypes = {
  id: PropTypes.string.isRequired,
  titleId: PropTypes.string.isRequired,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default Section;
