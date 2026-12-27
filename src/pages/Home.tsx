import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Clock3, Plus, ShieldCheck, Star, Wrench, Gauge, Truck, MapPin, Activity, Zap, Settings2 } from 'lucide-react';
import { services } from '../data/services';
import { parts } from '../data/parts';
import { money } from '../lib/storage';
import { useStore } from '../context/StoreContext';
import Icon from '../components/Icon';

const featuredParts = parts.filter((part) => ['p-01', 'p-03', 'p-05', 'p-12'].includes(part.id));
const capabilities = [
  { n: '01', title: 'Diagnostics', detail: 'Find the fault before replacing the part.', icon: Activity },
  { n: '02', title: 'Maintenance', detail: 'Keep every system working as it should.', icon: Settings2 },
  { n: '03', title: 'Parts supply', detail: 'Get dependable components without the hunt.', icon: Truck },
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
    <div className="home-industrial">
      <section className="forge-hero">
        <div className="forge-hero__photo" />
        <div className="forge-hero__grid" />
        <div className="container forge-hero__inner">
          <motion.div className="forge-hero__copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
            <div className="forge-eyebrow"><span /> MECHANIC / AUTOMOTIVE SERVICE SYSTEM</div>
            <h1>BUILT TO<br /><span>KEEP YOU</span><br /><i>MOVING.</i></h1>
            <p>Good work. Clear answers. No unnecessary detours. From diagnostics to dependable parts, get your vehicle sorted with confidence.</p>
            <div className="forge-hero__actions">
              <Link to="/book" className="forge-button">BOOK A SERVICE <ArrowUpRight size={18} /></Link>
              <Link to="/services" className="forge-link">Explore services <ArrowRight size={16} /></Link>
            </div>
          </motion.div>
          <div className="forge-hero__spec">
            <span className="spec-label">WORKSHOP STANDARD</span>
            <strong>01<span>/</span>04</strong>
            <div className="spec-line" />
            <small>DIAGNOSE<br />REPAIR<br />DELIVER</small>
          </div>
        </div>
        <div className="forge-hero__base container"><span>PRECISION OVER PROMISES</span><span>EST. FOR EVERYDAY DRIVERS</span><span>SCROLL TO INSPECT ↓</span></div>
      </section>

      <div className="forge-ticker" aria-label="Mechanic services"><div className="forge-ticker__track">{Array.from({length: 2}).map((_,i) => <span key={i}>DIAGNOSTICS <b>✳</b> REPAIRS <b>✳</b> MAINTENANCE <b>✳</b> QUALITY PARTS <b>✳</b> VEHICLE CARE <b>✳</b></span>)}</div></div>

      <section className="forge-proof container">
        <div className="forge-proof__intro"><span className="forge-label">THE MECHANIC STANDARD</span><h2>NO GUESSWORK.<br /><em>JUST GOOD WORK.</em></h2></div>
        <div className="forge-proof__items">
          <div><ShieldCheck /><strong>Work you can trust</strong><small>Careful, considered service.</small></div>
          <div><Gauge /><strong>Clear diagnosis</strong><small>Understand the issue first.</small></div>
          <div><Clock3 /><strong>Time respected</strong><small>A smoother booking process.</small></div>
        </div>
      </section>

      <section className="forge-services">
        <div className="container">
          <div className="forge-heading"><div><span className="forge-label">01 / SERVICE BAY</span><h2>WHAT NEEDS<br /><em>ATTENTION?</em></h2></div><p>Start with what your vehicle needs. We'll help you understand the work, the options and the next step.</p></div>
          <div className="forge-service-list">
            {services.slice(0, 3).map((service, index) => (
              <motion.article className="forge-service-row" key={service.id} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}>
                <span className="forge-service-row__number">0{index + 1}</span>
                <span className="forge-service-row__icon"><Icon name={service.icon} size={27} /></span>
                <div className="forge-service-row__text"><h3>{service.name}</h3><p>{service.description}</p></div>
                <span className="forge-service-row__duration"><Clock3 size={14} /> {service.duration}</span>
                <strong className="forge-service-row__price">{money(service.price)}</strong>
                <Link to={`/book?service=${service.id}`} aria-label={`Book ${service.name}`}><ArrowUpRight /></Link>
              </motion.article>
            ))}
          </div>
          <div className="forge-more"><span>Need a different service?</span><Link to="/services">VIEW ALL SERVICES <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="forge-workshop">
        <div className="forge-workshop__image"><span className="forge-image-tag">INSIDE THE WORKSHOP / 001</span></div>
        <div className="forge-workshop__copy"><span className="forge-label">02 / HOW WE WORK</span><h2>WE SHOW THE WORK.<br /><em>NOT JUST THE BILL.</em></h2><p>Vehicle care should feel straightforward. We focus on understanding the issue, explaining the options and keeping you informed while the work gets done.</p><ul><li><Check /> Recommendations you can understand</li><li><Check /> Updates through the process</li><li><Check /> Parts selected for the job</li></ul><Link to="/book" className="forge-button">GET YOUR VEHICLE CHECKED <ArrowUpRight size={18} /></Link></div>
      </section>

      <section className="forge-parts container">
        <div className="forge-heading"><div><span className="forge-label">03 / PARTS COUNTER</span><h2>COMPONENTS THAT<br /><em>DO THEIR JOB.</em></h2></div><p>Browse selected essentials and add what you need to your cart. Practical parts, straightforward ordering.</p></div>
        <div className="forge-parts-grid">{featuredParts.map((part, index) => (
          <article className="forge-part" key={part.id}>
            <div className="forge-part__visual"><span>PART / 0{index + 1}</span><Icon name={part.icon} size={58} strokeWidth={1.2} /><small>{part.brand}</small></div>
            <div className="forge-part__body"><span>{part.category}</span><h3>{part.name}</h3><div className="forge-part__meta"><span><Star size={13} fill="currentColor" /> {part.rating.toFixed(1)} ({part.reviews})</span><strong>{money(part.price)}</strong></div><button className={added === part.id ? 'is-added' : ''} onClick={() => quickAdd(part.id)}>{added === part.id ? <><Check size={15} /> ADDED</> : <><Plus size={15} /> ADD TO CART</>}</button></div>
          </article>
        ))}</div>
        <div className="forge-more"><span>Looking for a specific component?</span><Link to="/parts">OPEN PARTS STORE <ArrowRight size={16} /></Link></div>
      </section>

      <section className="forge-process"><div className="container"><div className="forge-heading"><div><span className="forge-label">04 / THE PROCESS</span><h2>THREE STEPS.<br /><em>ZERO DRAMA.</em></h2></div><p>We keep the journey simple, so getting your vehicle sorted doesn't become another problem to solve.</p></div><div className="forge-process-grid">{capabilities.map((item) => <article key={item.n}><span>{item.n}</span><item.icon size={30} /><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></div></section>

      <section className="forge-track container"><div className="forge-track__graphic"><div className="forge-track__crosshair" /><div className="forge-track__pin"><MapPin size={30} /></div><span>ORDER STATUS / LIVE VIEW</span><small>TRACKING SYSTEM — 001</small></div><div className="forge-track__copy"><span className="forge-label">05 / DELIVERY CONTROL</span><h2>KNOW WHAT'S<br /><em>HAPPENING NEXT.</em></h2><p>Keep your order in view, from confirmation through to delivery. Less wondering, more knowing.</p><Link to="/track" className="forge-button">TRACK AN ORDER <ArrowUpRight size={18} /></Link></div></section>

      <section className="forge-cta"><div className="container forge-cta__inner"><div><span className="forge-label">READY WHEN YOU ARE</span><h2>LET'S GET<br />YOU <em>MOVING.</em></h2></div><Link to="/book" className="forge-cta__button">BOOK YOUR SERVICE <ArrowUpRight size={20} /></Link></div></section>
    </div>
  );
}
