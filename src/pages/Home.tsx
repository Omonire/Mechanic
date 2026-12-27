import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Clock3, Plus, ShieldCheck, Star, Wrench, Gauge, Truck, MapPin } from 'lucide-react';
import { services } from '../data/services';
import { parts } from '../data/parts';
import { money } from '../lib/storage';
import { useStore } from '../context/StoreContext';
import Icon from '../components/Icon';

const featuredParts = parts.filter((part) => ['p-01', 'p-03', 'p-05', 'p-12'].includes(part.id));
const steps = [
  { number: '01', title: 'Tell us what you need', text: 'Choose a service or find the right part for your vehicle.', icon: Gauge },
  { number: '02', title: 'Choose your time', text: 'Book a workshop visit or request a mechanic at your location.', icon: Clock3 },
  { number: '03', title: 'Back on the road', text: 'Get clear updates, straightforward pricing and work you can trust.', icon: ShieldCheck },
];

export default function Home() {
  const { addToCart } = useStore();
  const [added, setAdded] = useState<string | null>(null);

  const quickAdd = (id: string) => {
    addToCart(id);
    setAdded(id);
    window.setTimeout(() => setAdded((current) => current === id ? null : current), 1500);
  };

  return (
    <div className="home-redesign">
      <section className="editorial-hero">
        <div className="editorial-hero__image" aria-hidden="true" />
        <div className="editorial-hero__shade" />
        <div className="container editorial-hero__content">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <span className="hero-kicker"><span className="hero-kicker__dot" /> THE BETTER WAY TO KEEP MOVING</span>
            <h1>Good cars<br /><em>deserve</em> good care.</h1>
            <p className="editorial-hero__lead">Expert servicing. Quality parts. No guesswork. Everything your car needs, in one straightforward place.</p>
            <div className="editorial-hero__actions">
              <Link to="/book" className="btn btn-primary">Book a service <ArrowUpRight size={18} /></Link>
              <Link to="/services" className="hero-text-link">Explore what we do <ArrowRight size={16} /></Link>
            </div>
          </motion.div>
          <div className="editorial-hero__aside">
            <span className="aside-index">01 / 04</span>
            <span className="aside-rule" />
            <span className="aside-caption">CARE THAT<br />GOES FURTHER.</span>
          </div>
        </div>
        <div className="editorial-hero__bottom container">
          <span>BUILT AROUND YOUR DRIVE</span>
          <span>REPAIRS · MAINTENANCE · PARTS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-strip__inner">
          <div><ShieldCheck size={19} /><span><strong>Trusted expertise</strong><small>Skilled technicians</small></span></div>
          <div><Wrench size={19} /><span><strong>Clear estimates</strong><small>No surprise add-ons</small></span></div>
          <div><Truck size={19} /><span><strong>Parts delivered</strong><small>Right to your door</small></span></div>
          <div><Clock3 size={19} /><span><strong>Easy booking</strong><small>On your schedule</small></span></div>
        </div>
      </section>

      <section className="section container redesign-services">
        <div className="redesign-section-head">
          <div><span className="section-overline">01 — WHAT WE DO</span><h2>Everything your car needs.<br /><em>Nothing it doesn't.</em></h2></div>
          <p>From routine maintenance to the parts that keep you moving, get the right help without the runaround.</p>
        </div>
        <div className="redesign-service-grid">
          {services.slice(0, 3).map((service, index) => (
            <motion.article className="redesign-service-card" key={service.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }}>
              <div className="redesign-service-card__top"><span>0{index + 1}</span><span className="service-time"><Clock3 size={13} /> {service.duration}</span></div>
              <span className="redesign-service-card__icon"><Icon name={service.icon} size={28} /></span>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <div className="redesign-service-card__foot"><strong>{money(service.price)}</strong><Link to={`/book?service=${service.id}`} aria-label={`Book ${service.name}`}><ArrowUpRight size={20} /></Link></div>
            </motion.article>
          ))}
        </div>
        <div className="section-link-row"><span>Need something else?</span><Link to="/services">View all services <ArrowRight size={16} /></Link></div>
      </section>

      <section className="workshop-feature">
        <div className="workshop-feature__photo" />
        <div className="workshop-feature__copy">
          <span className="section-overline">02 — A BETTER KIND OF WORKSHOP</span>
          <h2>Respect for your car.<br /><em>Respect for your time.</em></h2>
          <p>We believe great car care starts with listening. You'll know what's happening, what it costs and what comes next — before the work begins.</p>
          <ul><li><Check size={16} /> Straightforward recommendations</li><li><Check size={16} /> Updates while work is underway</li><li><Check size={16} /> Quality parts and careful workmanship</li></ul>
          <Link to="/book" className="btn btn-primary">Meet your next mechanic <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="section container redesign-parts">
        <div className="redesign-section-head">
          <div><span className="section-overline">03 — THE PARTS DEPARTMENT</span><h2>The right part.<br /><em>First time.</em></h2></div>
          <p>Shop selected components for the jobs that matter. Find what you need and add it to your order in a few taps.</p>
        </div>
        <div className="redesign-parts-grid">
          {featuredParts.map((part) => (
            <article className="redesign-part-card" key={part.id}>
              <div className="redesign-part-card__visual"><span>{part.brand}</span><Icon name={part.icon} size={54} strokeWidth={1.25} /></div>
              <div className="redesign-part-card__body"><small>{part.category}</small><h3>{part.name}</h3><div className="redesign-part-card__meta"><span><Star size={13} fill="currentColor" /> {part.rating.toFixed(1)} ({part.reviews})</span><strong>{money(part.price)}</strong></div><button className={`redesign-add ${added === part.id ? 'is-added' : ''}`} onClick={() => quickAdd(part.id)}>{added === part.id ? <><Check size={15} /> Added to cart</> : <><Plus size={15} /> Add to cart</>}</button></div>
            </article>
          ))}
        </div>
        <div className="section-link-row"><span>Looking for a specific component?</span><Link to="/parts">Browse the parts store <ArrowRight size={16} /></Link></div>
      </section>

      <section className="process-section">
        <div className="container">
          <div className="redesign-section-head">
            <div><span className="section-overline">04 — SIMPLE BY DESIGN</span><h2>Three steps.<br /><em>Then you're moving.</em></h2></div>
            <p>Getting your car sorted shouldn't feel like another job. We've made the process refreshingly simple.</p>
          </div>
          <div className="process-grid">{steps.map((step) => <article className="process-step" key={step.number}><span className="process-step__number">{step.number}</span><step.icon size={25} strokeWidth={1.6} /><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
        </div>
      </section>

      <section className="container redesign-track">
        <div className="redesign-track__visual"><div className="track-orbit track-orbit--one" /><div className="track-orbit track-orbit--two" /><div className="track-pin"><MapPin size={28} /></div><span className="track-coordinate">06° 27' N / 03° 23' E</span></div>
        <div className="redesign-track__copy"><span className="section-overline">YOUR ORDER, IN VIEW</span><h2>Know where<br /><em>things stand.</em></h2><p>Parts on the way? Keep an eye on every step, from order confirmation to delivery at your door.</p><Link to="/track" className="btn btn-primary">Track an order <ArrowUpRight size={17} /></Link></div>
      </section>

      <section className="container redesign-final-cta"><div><span className="section-overline">LET'S GET YOU MOVING</span><h2>Your car called.<br /><em>It wants better care.</em></h2></div><Link to="/book" className="btn btn-light">Book your service <ArrowUpRight size={18} /></Link></section>
    </div>
  );
}
