import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

/** Fades and slides its content in once when it scrolls into view. */
const Reveal = ({ as = 'div', delay = 0, x = 0, y = 24, amount = 'some', once = true, className, children, ...rest }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

Reveal.propTypes = {
  as: PropTypes.string,
  delay: PropTypes.number,
  x: PropTypes.number,
  y: PropTypes.number,
  amount: PropTypes.oneOfType([PropTypes.number, PropTypes.oneOf(['some', 'all'])]),
  once: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default Reveal;
