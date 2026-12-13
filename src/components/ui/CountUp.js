import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/**
 * Counts from `from` to `to` once it scrolls into view. The animated text is written straight to the DOM
 * (no re-renders); a screen-reader-only copy always holds the final value.
 */
const CountUp = ({ to, from = 0, duration = 1.6, decimals = 0, prefix = '', suffix = '', className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const format = (value) => `${prefix}${value.toFixed(decimals)}${suffix}`;

    if (reduceMotion) {
      node.textContent = format(to);
      return undefined;
    }
    if (!inView) return undefined;

    const controls = animate(from, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        node.textContent = format(value);
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, from, to, duration, decimals, prefix, suffix]);

  return (
    <span className={`countup ${className}`.trim()}>
      <span ref={ref} aria-hidden="true">
        {`${prefix}${from.toFixed(decimals)}${suffix}`}
      </span>
      <span className="sr-only">{`${prefix}${to.toFixed(decimals)}${suffix}`}</span>
    </span>
  );
};

CountUp.propTypes = {
  to: PropTypes.number.isRequired,
  from: PropTypes.number,
  duration: PropTypes.number,
  decimals: PropTypes.number,
  prefix: PropTypes.string,
  suffix: PropTypes.string,
  className: PropTypes.string,
};

export default CountUp;
