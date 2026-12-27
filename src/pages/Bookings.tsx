import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Clock, MapPin, Wrench } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatDate, money } from '../lib/storage';
import SplitText from '../components/bits/SplitText';
import BlurText from '../components/bits/BlurText';
import Reveal from '../components/bits/Reveal';
import Aurora from '../components/bits/Aurora';

export default function Bookings() {
  const { bookings } = useStore();

  return (
    <>
      <section className="page-head" style={{ position: 'relative', overflow: 'hidden' }}>
        <Aurora />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow">My bookings</span>
          <h1 className="page-title">
            <SplitText text="Your service " by="word" /> <span className="gradient-text">calendar</span>
          </h1>
          <BlurText
            className="page-sub"
            text="Every service visit you booked on this device. Each one gets a mechanic assigned before the visit."
            delay={0.2}
          />
        </div>
      </section>

      <section className="container">
        {bookings.length === 0 ? (
          <Reveal>
            <div className="empty glass">
              <span className="empty__icon">
                <CalendarCheck size={28} />
              </span>
              <h3>No bookings yet</h3>
              <p className="muted">Book a service and your visit will appear here with its booking ID.</p>
              <Link to="/book" className="btn btn-primary">
                Book a service <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="bookings-list">
            {bookings.map((b, i) => (
              <Reveal key={b.id} delay={i * 0.06}>
                <article className="booking-card glass">
                  <div className="booking-card__icon">
                    <Wrench size={22} />
                  </div>
                  <div className="booking-card__main">
                    <div className="booking-card__top">
                      <h3>{b.serviceName}</h3>
                      <span className="pill pill-success">Confirmed</span>
                    </div>
                    <p className="muted">
                      {b.vehicle} · Booking {b.id}
                    </p>
                    <div className="booking-card__meta">
                      <span>
                        <Clock size={15} /> {formatDate(b.date)} · {b.time}
                      </span>
                      <span>
                        <MapPin size={15} /> {b.place === 'home' ? (b.address || 'Home visit') : 'Workshop — 24 Torque Street'}
                      </span>
                    </div>
                  </div>
                  <div className="booking-card__price">
                    <span className="muted">From</span>
                    <strong>{money(b.price)}</strong>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal>
              <div className="services-help glass">
                <div>
                  <h3>Need one more visit?</h3>
                  <p className="muted">Book another service in under a minute.</p>
                </div>
                <Link to="/book" className="btn btn-primary">
                  Book a service <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        )}
      </section>
    </>
  );
}
