import React from 'react';
import PropTypes from 'prop-types';
import Icon from './Icon';

const Chip = ({ as: Tag = 'span', tone = 'neutral', size = 'md', icon, className = '', children }) => (
  <Tag className={`chip chip--${tone} chip--${size} ${className}`.trim()}>
    {icon ? <Icon name={icon} size={14} /> : null}
    {children}
  </Tag>
);

Chip.propTypes = {
  as: PropTypes.string,
  tone: PropTypes.oneOf(['neutral', 'cyan', 'violet', 'pink']),
  size: PropTypes.oneOf(['sm', 'md']),
  icon: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default Chip;
