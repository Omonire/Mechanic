import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Star } from 'lucide-react';
import { services } from '../data/services';
import { money } from '../lib/storage';
import Icon from '../components/Icon';
import SpotlightCard from '../components/bits/SpotlightCard';
import Reveal from '../components/bits/Reveal';
import SplitText from '../components/bits/SplitText';
import BlurText from '../components/bits/BlurText';
import Aurora from '../components/bits/Aurora';

export default function Services() {
  return (
    <>
      <section className="page-head" style={{ position: 'relative', overflow: 'hidden' }}>
        <Aurora />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow">Our services</span>
          <h1 className="page-title">
            <SplitText text="Expert care for every " by="word" /> <span className="gradient-text">mile</span>
          </h1>
          <BlurText
            className="page-sub"
            text="Pick a service, choose a time and place. A certified mechanic handles the rest. Fixed prices, no surprises."
            delay={0.25}
          />
        </div>
      </section>

      <section className="container">
        <div className="services-grid">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.07}>
              <SpotlightCard className="service-card">
                <div className="service-card__top">
                  <span className="service-card__icon">
                    <Icon name={s.icon} size={26} />
                  </span>
                  {s.featured && <span className="pill pill-accent">Popular</span>}
                </div>
                <h3>{s.name}</h3>
                <p className="service-card__tagline">{s.tagline}</p>
                <p className="service-card__desc muted">{s.description}</p>
                <ul className="service-card__list">
                  {s.includes.map((item) => (
                    <li key={item}>
                      <span className="tick" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="service-card__meta">
                  <span>
                    <Clock size={15} /> {s.duration}
                  </span>
                  <span>
                    <Star size={15} /> {s.rating.toFixed(1)} · {s.jobs} jobs
                  </span>
                </div>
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

        <Reveal className="services-help glass">
          <div>
            <h3>Not sure what your car needs?</h3>
            <p className="muted">Start with an engine diagnostic. We find the fault and give you a fixed quote first.</p>
          </div>
          <Link to="/book?service=diagnostics" className="btn btn-primary">
            Book diagnostics <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
