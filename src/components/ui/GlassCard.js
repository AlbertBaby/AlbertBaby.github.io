import React, { forwardRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Frosted-glass surface.
 * - `neon`: false | 'hover' | 'always'  -> animated gradient outline
 * - `spotlight`: cursor-following highlight (mouse only)
 * - `reveal`: fade/slide in when scrolled into view (the card itself is the motion element, so its
 *   backdrop blur is never trapped under a faded parent)
 * - `tilt`: subtle 3D tilt that follows the mouse
 */
const GlassCard = forwardRef(function GlassCard(
  {
    as = 'div',
    variant = 'default',
    neon = false,
    spotlight = true,
    reveal = false,
    tilt = false,
    className = '',
    style,
    children,
    onPointerMove,
    onPointerLeave,
    ...rest
  },
  ref
) {
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22 });
  const tiltEnabled = tilt && !reduceMotion;

  const handlePointerMove = useCallback(
    (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (spotlight) {
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
      }
      if (tiltEnabled && rect.width > 0 && rect.height > 0) {
        rotateY.set((x / rect.width - 0.5) * 8);
        rotateX.set(-(y / rect.height - 0.5) * 8);
      }
      if (onPointerMove) onPointerMove(event);
    },
    [spotlight, tiltEnabled, rotateX, rotateY, onPointerMove]
  );

  const handlePointerLeave = useCallback(
    (event) => {
      rotateX.set(0);
      rotateY.set(0);
      if (onPointerLeave) onPointerLeave(event);
    },
    [rotateX, rotateY, onPointerLeave]
  );

  const classes = [
    'glass',
    variant !== 'default' && `glass--${variant}`,
    neon && `neon neon--${neon === true ? 'hover' : neon}`,
    spotlight && 'spotlight',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const animated = Boolean(reveal) || tiltEnabled;
  const Tag = animated ? motion[as] : as;

  const motionProps = animated
    ? {
        ...(reveal
          ? {
              initial: { opacity: 0, y: reveal.y ?? 28 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, amount: 'some', margin: '0px 0px -8% 0px' },
              transition: { duration: 0.6, delay: reveal.delay ?? 0, ease: EASE },
            }
          : {}),
        style: tiltEnabled ? { ...style, rotateX: springX, rotateY: springY, transformPerspective: 900 } : style,
      }
    : { style };

  return (
    <Tag
      ref={ref}
      className={classes}
      onPointerMove={spotlight || tiltEnabled ? handlePointerMove : onPointerMove}
      onPointerLeave={tiltEnabled ? handlePointerLeave : onPointerLeave}
      {...motionProps}
      {...rest}
    >
      {children}
    </Tag>
  );
});

GlassCard.propTypes = {
  as: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'strong', 'flat']),
  neon: PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['hover', 'always'])]),
  spotlight: PropTypes.bool,
  reveal: PropTypes.oneOfType([PropTypes.bool, PropTypes.shape({ delay: PropTypes.number, y: PropTypes.number })]),
  tilt: PropTypes.bool,
  className: PropTypes.string,
  style: PropTypes.object,
  children: PropTypes.node,
  onPointerMove: PropTypes.func,
  onPointerLeave: PropTypes.func,
};

export default GlassCard;
