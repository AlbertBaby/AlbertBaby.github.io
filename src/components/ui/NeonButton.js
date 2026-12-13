import React from 'react';
import PropTypes from 'prop-types';
import Icon from './Icon';

/** Link-or-button with a gradient (primary) or glass + neon outline (ghost) treatment. */
const NeonButton = ({
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon,
  external = false,
  className = '',
  children,
  ...rest
}) => {
  const classes = `btn btn--${variant} btn--${size} neon neon--hover ${className}`.trim();
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {icon ? <Icon name={icon} size={size === 'lg' ? 20 : 18} /> : null}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick} {...rest}>
      {content}
    </button>
  );
};

NeonButton.propTypes = {
  href: PropTypes.string,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(['primary', 'ghost']),
  size: PropTypes.oneOf(['md', 'lg']),
  icon: PropTypes.string,
  external: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default NeonButton;
