import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../ui/Icon';
import ThemeToggle from '../ui/ThemeToggle';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { NAV_ITEMS, SECTION_IDS } from '../../data/navigation';
import { PROFILE } from '../../data/profile';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);
  const burgerRef = useRef(null);
  const wrapRef = useRef(null);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus && burgerRef.current) burgerRef.current.focus();
  }, []);

  // Escape closes the mobile menu (focus returns to the button); a click outside closes it too.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu(true);
    };
    const onPointerDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) closeMenu(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, closeMenu]);

  return (
    <header className="navbar-wrap" ref={wrapRef}>
      <nav className="navbar glass" aria-label="Primary">
        <a href="#home" className="navbar__brand" aria-label={`${PROFILE.name} - back to top`}>
          <span className="monogram">{PROFILE.initials}</span>
        </a>

        <ul className="navbar__links">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`navbar__link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="navbar__pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="navbar__label">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="navbar__actions">
          <ThemeToggle />
          <button
            ref={burgerRef}
            type="button"
            className="navbar__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="navbar__sheet glass glass--strong"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__sheet-link${active === item.id ? ' is-active' : ''}`}
                    aria-current={active === item.id ? 'location' : undefined}
                    onClick={() => closeMenu(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
