import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="nav__brand">
              <span className="nav__mark">
                <Wrench size={18} strokeWidth={2.4} />
              </span>
              <span className="nav__name">Mechanic</span>
            </Link>
            <p className="muted">
              Book expert car service, shop genuine spare parts and follow your delivery from warehouse to driveway.
            </p>
            <div className="footer__contact">
              <span>
                <MapPin size={15} /> 24 Torque Street, Motor City
              </span>
              <span>
                <Phone size={15} /> +1 (555) 014-9920
              </span>
              <span>
                <Mail size={15} /> hello@mechanic.demo
              </span>
              <span>
                <Clock size={15} /> Mon – Sat, 08:00 – 18:00
              </span>
            </div>
          </div>

          <div className="footer__col">
            <h4>Explore</h4>
            <Link to="/services">Services</Link>
            <Link to="/book">Book a visit</Link>
            <Link to="/parts">Spare parts</Link>
            <Link to="/delivery">Your cart</Link>
          </div>

          <div className="footer__col">
            <h4>Support</h4>
            <Link to="/track">Track an order</Link>
            <Link to="/bookings">My bookings</Link>
            <a href="#top">Warranty</a>
            <a href="#top">Contact</a>
          </div>

          <div className="footer__col footer__cta">
            <h4>Need a hand?</h4>
            <p className="muted">Tell us what your car is doing. We will give you a clear next step.</p>
            <Link to="/book" className="btn btn-ghost btn-sm">
              Book a service <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="muted">© {new Date().getFullYear()} Mechanic. Demo website — all data is sample data.</span>
          <span className="muted">Built with React, React Router and Framer Motion.</span>
        </div>
      </div>
    </footer>
  );
}
