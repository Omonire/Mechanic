import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Gauge,
  MapPin,
  Package,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Wrench,
} from 'lucide-react';
import { services } from '../data/services';
import { parts } from '../data/parts';
import { money } from '../lib/storage';
import { useStore } from '../context/StoreContext';
import Icon from '../components/Icon';
import Aurora from '../components/bits/Aurora';
import SplitText from '../components/bits/SplitText';
import BlurText from '../components/bits/BlurText';
import ShinyText from '../components/bits/ShinyText';
import GradientText from '../components/bits/GradientText';
import SpotlightCard from '../components/bits/SpotlightCard';
import TiltedCard from '../components/bits/TiltedCard';
import Magnet from '../components/bits/Magnet';
import CountUp from '../components/bits/CountUp';
import Marquee from '../components/bits/Marquee';
import Reveal from '../components/bits/Reveal';

const brands = ['Toyota', 'BMW', 'Ford', 'Honda', 'Tesla', 'Mercedes', 'Audi', 'Volkswagen', 'Porsche', 'Nissan', 'Hyundai', 'Kia'];

const steps = [
  {
    n: '01',
    title: 'Choose your service',
    text: 'Pick from eight fixed-price services. Each one shows the time and what is included.',
    icon: Gauge,
  },
  {
    n: '02',
    title: 'Pick a time and place',
    text: 'Come to our workshop or let a certified mechanic drive out to your address.',
    icon: MapPin,
  },
  {
    n: '03',
    title: 'We handle the rest',
    text: 'We confirm by phone, do the work and send you a clear report when it is done.',
    icon: Wrench,
  },
];

const testimonials = [
  { name: 'Maya R.', car: 'Honda Civic', text: 'Booked an oil change at 9 and drove away at 9:40. Simple, quick and no upselling.', stars: 5 },
  { name: 'Daniel K.', car: 'BMW 320i', text: 'The diagnostic report was clear. They found the fault in minutes and the quote did not change.', stars: 5 },
  { name: 'Priya S.', car: 'Toyota RAV4', text: 'Ordered brake pads at night and they arrived before lunch. The tracking page is fun to watch.', stars: 5 },
  { name: 'Tom A.', car: 'Ford Focus', text: 'Mobile brake repair in my driveway. The mechanic explained every part he replaced.', stars: 4 },
  { name: 'Elena V.', car: 'Audi A4', text: 'Clean design, honest prices. I booked the full inspection and got photos with the report.', stars: 5 },
];

const featuredParts = parts.filter((p) => ['p-01', 'p-03', 'p-05', 'p-12'].includes(p.id));

function HeroVisual() {
  return (
    <div className="hero__visual">
      <div className="hero__ring" aria-hidden="true">
        <motion.div
          className="hero__ring-spin"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 26, ease: 'linear' }}
        />
        <span className="hero__ring-core">
          <Wrench size={44} strokeWidth={1.5} />
        </span>
      </div>

      <motion.div
        className="hero__card glass"
        initial={{ opacity: 0, y: 26, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero__card-head">
          <span className="live-dot" />
          <span>Live service · Bay 3</span>
        </div>
        <h4>Engine Diagnostics</h4>
        <p className="muted">2019 Corolla · Mechanic Sam O.</p>
        <div className="hero__bar">
          <motion.div
            className="hero__bar-fill"
            initial={{ width: '8%' }}
            animate={{ width: ['8%', '72%', '40%', '86%'] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' }}
          />
        </div>
        <div className="hero__card-foot">
          <span>
            <Check size={14} /> Scan complete
          </span>
          <span className="accent">Report 72%</span>
        </div>
      </motion.div>

      <motion.div
        className="hero__chip glass float-soft"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, type: 'spring', stiffness: 200, damping: 18 }}
      >
        <span className="hero__chip-icon">
          <Truck size={18} />
        </span>
        <div>
          <strong>Parcel out for delivery</strong>
          <small className="muted">Order MC-482913 · ETA 18 min</small>
        </div>
      </motion.div>

      <motion.div
        className="hero__chip hero__chip--right glass float-soft"
        style={{ animationDelay: '1.2s' }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: 'spring', stiffness: 200, damping: 18 }}
      >
        <span className="hero__chip-icon hero__chip-icon--green">
          <ShieldCheck size={18} />
        </span>
        <div>
          <strong>12-month warranty</strong>
          <small className="muted">On parts and labour</small>
        </div>
      </motion.div>
    </div>
  );
}

export default function Home() {
  const { addToCart } = useStore();
  const [added, setAdded] = useState<string | null>(null);

  const quickAdd = (id: string) => {
    addToCart(id);
    setAdded(id);
    window.setTimeout(() => setAdded((cur) => (cur === id ? null : cur)), 1400);
  };

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <Aurora />
        <div className="container hero__inner">
          <div className="hero__copy">
            <motion.span
              className="pill pill-accent hero__badge"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Sparkles size={13} /> Certified mechanics · 4.9 average rating
            </motion.span>

            <h1 className="hero__title">
              <SplitText text="Car care that runs" by="word" delay={0.1} />
              <br />
              <GradientText>
                <SplitText text="like clockwork." by="word" delay={0.35} />
              </GradientText>
            </h1>

            <BlurText
              className="hero__sub"
              text="Book expert car service in seconds, shop genuine spare parts and follow your delivery from warehouse to driveway."
              delay={0.6}
            />

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.6 }}
            >
              <Magnet strength={0.3}>
                <Link to="/book" className="btn btn-primary">
                  Book a service <ArrowRight size={17} />
                </Link>
              </Magnet>
              <Magnet strength={0.3}>
                <Link to="/parts" className="btn btn-ghost">
                  Shop spare parts
                </Link>
              </Magnet>
            </motion.div>

            <motion.div
              className="hero__proof"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.7 }}
            >
              <div className="hero__avatars">
                {['MR', 'DK', 'PS', 'TA'].map((x, i) => (
                  <span key={x} style={{ background: ['#ff5a1f', '#ffb347', '#7c3aed', '#0ea5e9'][i] }}>
                    {x}
                  </span>
                ))}
              </div>
              <div>
                <div className="hero__stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <small className="muted">Loved by 25,000+ drivers</small>
              </div>
            </motion.div>
          </div>

          <HeroVisual />
        </div>
      </section>

      {/* ---------------- BRAND MARQUEE ---------------- */}
      <section className="brands">
        <div className="container">
          <p className="brands__label muted">Trusted for all major makes</p>
        </div>
        <Marquee duration={34}>
          {brands.map((b) => (
            <span key={b} className="brand-chip">
              {b}
            </span>
          ))}
        </Marquee>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Services</span>
            <h2 className="section-title">
              Fixed prices. <ShinyText>Zero surprises.</ShinyText>
            </h2>
            <p className="section-sub">Every service includes a certified mechanic, clear pricing and a short report.</p>
          </div>
          <Link to="/services" className="btn btn-ghost btn-sm">
            All services <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="services-grid services-grid--home">
          {services.slice(0, 3).map((s, i) => (
            <Reveal key={s.id} delay={i * 0.09}>
              <SpotlightCard className="service-card service-card--home">
                <div className="service-card__top">
                  <span className="service-card__icon">
                    <Icon name={s.icon} size={26} />
                  </span>
                  <span className="pill">{s.duration}</span>
                </div>
                <h3>{s.name}</h3>
                <p className="service-card__desc muted">{s.description}</p>
                <div className="service-card__foot">
                  <div className="price">
                    <span className="price__from">from</span> {money(s.price)}
                  </div>
                  <Link to={`/book?service=${s.id}`} className="btn btn-primary btn-sm">
                    Book now <ArrowRight size={15} />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">How it works</span>
              <h2 className="section-title">Three steps to a happy car</h2>
            </div>
          </div>
          <div className="steps">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1} className="step-wrap">
                <div className="step">
                  <span className="step__n">{s.n}</span>
                  <span className="step__icon">
                    <s.icon size={22} />
                  </span>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.text}</p>
                </div>
                {i < steps.length - 1 && <span className="step__line" aria-hidden="true" />}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="container">
        <Reveal className="stats glass">
          <div className="stat">
            <strong>
              <CountUp to={25} suffix="k+" />
            </strong>
            <span className="muted">Cars serviced</span>
          </div>
          <div className="stat">
            <strong>
              <CountUp to={4.9} decimals={1} />
            </strong>
            <span className="muted">Average rating</span>
          </div>
          <div className="stat">
            <strong>
              <CountUp to={24} suffix="h" />
            </strong>
            <span className="muted">Parts delivery</span>
          </div>
          <div className="stat">
            <strong>
              <CountUp to={120} suffix="+" />
            </strong>
            <span className="muted">Certified mechanics</span>
          </div>
        </Reveal>
      </section>

      {/* ---------------- PARTS ---------------- */}
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Spare parts</span>
            <h2 className="section-title">
              Parts that fit. <GradientText>Delivered fast.</GradientText>
            </h2>
            <p className="section-sub">Genuine and OEM-grade parts from brands your mechanic trusts.</p>
          </div>
          <Link to="/parts" className="btn btn-ghost btn-sm">
            Visit the store <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="parts-grid">
          {featuredParts.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07}>
              <TiltedCard className="part-tilt">
                <article className="part-card">
                  <div className="part-card__visual">
                    {p.tag && <span className="pill pill-accent part-card__tag">{p.tag}</span>}
                    <span className="part-card__brand">{p.brand}</span>
                    <motion.span
                      className="part-card__icon"
                      whileHover={{ rotate: 12, scale: 1.08 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 14 }}
                    >
                      <Icon name={p.icon} size={52} strokeWidth={1.4} />
                    </motion.span>
                    <span className="part-card__glow" />
                  </div>
                  <div className="part-card__body">
                    <span className="part-card__cat">{p.category}</span>
                    <h3>{p.name}</h3>
                    <div className="part-card__rating">
                      <Star size={14} /> {p.rating.toFixed(1)} <span className="muted">({p.reviews})</span>
                    </div>
                    <div className="part-card__foot">
                      <div>
                        <span className="part-card__price">{money(p.price)}</span>
                        {p.oldPrice && <span className="part-card__old">{money(p.oldPrice)}</span>}
                      </div>
                      <motion.button
                        className={`btn btn-sm ${added === p.id ? 'btn-added' : 'btn-primary'}`}
                        onClick={() => quickAdd(p.id)}
                        whileTap={{ scale: 0.92 }}
                      >
                        {added === p.id ? (
                          <>
                            <Check size={15} /> Added
                          </>
                        ) : (
                          <>
                            <Plus size={15} /> Add
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </article>
              </TiltedCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- DELIVERY BAND ---------------- */}
      <section className="container">
        <Reveal className="delivery-band">
          <div className="delivery-band__copy">
            <span className="eyebrow">Demo delivery</span>
            <h2 className="section-title">
              Watch your parcel <GradientText>move in real time.</GradientText>
            </h2>
            <p className="section-sub">
              Place a demo order and follow it through five clear steps: confirmed, packed, shipped, out for delivery and delivered.
            </p>
            <div className="delivery-band__actions">
              <Magnet strength={0.25}>
                <Link to="/parts" className="btn btn-primary">
                  <Package size={16} /> Order a part
                </Link>
              </Magnet>
              <Link to="/track" className="btn btn-ghost">
                Track an order
              </Link>
            </div>
          </div>

          <div className="delivery-band__card glass">
            <div className="delivery-band__head">
              <span className="pill pill-accent">
                <span className="live-dot" style={{ width: 6, height: 6 }} /> Out for delivery
              </span>
              <span className="muted">MC-482913</span>
            </div>
            <div className="delivery-steps">
              {[
                { label: 'Order confirmed', icon: Check },
                { label: 'Packed at warehouse', icon: Package },
                { label: 'Handed to courier', icon: Truck },
                { label: 'Out for delivery', icon: MapPin },
                { label: 'Delivered', icon: ShieldCheck },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  className={`delivery-step ${i <= 3 ? 'is-done' : ''} ${i === 3 ? 'is-active' : ''}`}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 * i, duration: 0.45 }}
                >
                  <span className="delivery-step__dot">
                    <s.icon size={14} />
                  </span>
                  <span>{s.label}</span>
                  {i === 3 && <span className="pill pill-accent">Now</span>}
                </motion.div>
              ))}
            </div>
            <div className="hero__bar" style={{ marginTop: 18 }}>
              <motion.div
                className="hero__bar-fill"
                initial={{ width: '10%' }}
                whileInView={{ width: '74%' }}
                viewport={{ once: true }}
                transition={{ duration: 2.4, ease: 'easeInOut', delay: 0.3 }}
              />
            </div>
            <div className="hero__card-foot" style={{ marginTop: 10 }}>
              <span>
                <Clock size={14} /> ETA 18 min
              </span>
              <span className="muted">Driver: James W.</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="section">
        <div className="container section-head">
          <div>
            <span className="eyebrow">Drivers say</span>
            <h2 className="section-title">Good work travels fast</h2>
          </div>
        </div>
        <Marquee duration={42}>
          {testimonials.map((t) => (
            <article key={t.name} className="quote-card glass">
              <div className="quote-card__stars">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p>“{t.text}”</p>
              <footer>
                <span className="quote-card__avatar">{t.name.slice(0, 1)}</span>
                <div>
                  <strong>{t.name}</strong>
                  <small className="muted">{t.car}</small>
                </div>
              </footer>
            </article>
          ))}
        </Marquee>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="container">
        <Reveal className="cta-band">
          <Aurora />
          <div className="cta-band__inner">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              Ready when you are
            </span>
            <h2 className="section-title">
              Give your car the care <GradientText>it deserves.</GradientText>
            </h2>
            <p className="section-sub" style={{ margin: '14px auto 28px' }}>
              Book a service today or fill your cart with genuine parts. This is a demo, so try everything.
            </p>
            <div className="cta-band__actions">
              <Magnet strength={0.3}>
                <Link to="/book" className="btn btn-primary">
                  Book a service <ArrowRight size={17} />
                </Link>
              </Magnet>
              <Link to="/services" className="btn btn-ghost">
                Explore services
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
