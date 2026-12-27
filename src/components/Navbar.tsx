import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, Wrench, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import Magnet from './bits/Magnet';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/parts', label: 'Parts' },
  { to: '/delivery', label: 'Cart' },
  { to: '/track', label: 'Track' },
  { to: '/bookings', label: 'Bookings' },
];

export default function Navbar() {
  const { cartCount } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="Mechanic home">
          <span className="nav__mark">
            <Wrench size={18} strokeWidth={2.4} />
          </span>
          <span className="nav__name">Mechanic</span>
        </Link>

        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
              {({ isActive }) => (
                <>
                  {l.label}
                  {l.to === '/delivery' && cartCount > 0 && <span className="nav__badge">{cartCount}</span>}
                  {isActive && <motion.span layoutId="nav-underline" className="nav__underline" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="nav__actions">
          <Link to="/delivery" className="nav__cart" aria-label={`Cart, ${cartCount} items`}>
            <ShoppingBag size={18} />
            <span className="nav__cart-count">{cartCount}</span>
          </Link>
          <Magnet strength={0.25}>
            <Link to="/book" className="btn btn-primary btn-sm nav__cta">
              Book a service
            </Link>
          </Magnet>
          <button className="nav__toggle" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container nav__mobile-inner">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `nav__mobile-link ${isActive ? 'is-active' : ''}`}>
                    {l.label}
                    {l.to === '/delivery' && cartCount > 0 && <span className="nav__badge">{cartCount}</span>}
                  </NavLink>
                </motion.div>
              ))}
              <Link to="/book" className="btn btn-primary btn-block" style={{ marginTop: 12 }}>
                Book a service
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
