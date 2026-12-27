import { useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check, MapPin, Phone, Truck, Wrench } from 'lucide-react';
import { getService, services, timeSlots } from '../data/services';
import { useStore, type Booking } from '../context/StoreContext';
import { formatDate, money } from '../lib/storage';
import SplitText from '../components/bits/SplitText';
import BlurText from '../components/bits/BlurText';
import Reveal from '../components/bits/Reveal';
import Aurora from '../components/bits/Aurora';

function todayISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export default function Book() {
  const [params] = useSearchParams();
  const { addBooking } = useStore();
  const [serviceId, setServiceId] = useState(() => {
    const wanted = params.get('service');
    return getService(wanted) ? (wanted as string) : services[0].id;
  });
  const [form, setForm] = useState({
    name: '',
    phone: '',
    vehicle: '',
    date: todayISO(),
    time: timeSlots[0],
    place: 'workshop' as 'workshop' | 'home',
    address: '',
    notes: '',
  });
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const service = useMemo(() => getService(serviceId) ?? services[0], [serviceId]);

  const setField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const booking = addBooking({
      serviceId: service.id,
      serviceName: service.name,
      price: service.price,
      name: form.name,
      phone: form.phone,
      vehicle: form.vehicle,
      date: form.date,
      time: form.time,
      place: form.place,
      address: form.place === 'home' ? form.address : '',
      notes: form.notes,
    });
    setConfirmed(booking);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmed) {
    return (
      <section className="page-head" style={{ position: 'relative', overflow: 'hidden' }}>
        <Aurora />
        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: 760 }}>
          <motion.div
            className="glass confirm"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
          >
            <motion.span
              className="confirm__icon"
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.15 }}
            >
              <Check size={34} strokeWidth={2.6} />
            </motion.span>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              Booking {confirmed.id}
            </span>
            <h1 className="page-title" style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)' }}>
              You are booked in.
            </h1>
            <p className="page-sub" style={{ margin: '14px auto 0' }}>
              We will call {confirmed.phone} to confirm the visit. Keep your booking ID for the day.
            </p>

            <div className="confirm__rows">
              <div>
                <span className="muted">Service</span>
                <strong>{confirmed.serviceName}</strong>
              </div>
              <div>
                <span className="muted">When</span>
                <strong>
                  {formatDate(confirmed.date)} · {confirmed.time}
                </strong>
              </div>
              <div>
                <span className="muted">Vehicle</span>
                <strong>{confirmed.vehicle}</strong>
              </div>
              <div>
                <span className="muted">Where</span>
                <strong>{confirmed.place === 'home' ? `At your address — ${confirmed.address}` : 'Mechanic workshop, 24 Torque Street'}</strong>
              </div>
              <div>
                <span className="muted">Price from</span>
                <strong className="accent">{money(confirmed.price)}</strong>
              </div>
            </div>

            <div className="confirm__actions">
              <Link to="/bookings" className="btn btn-primary">
                View my bookings <ArrowRight size={16} />
              </Link>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setConfirmed(null);
                  setForm((f) => ({ ...f, notes: '' }));
                }}
              >
                Book another service
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-head" style={{ position: 'relative', overflow: 'hidden' }}>
        <Aurora />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow">Book a service</span>
          <h1 className="page-title">
            <SplitText text="Pick a time. " by="word" /> <span className="gradient-text">We come to you.</span>
          </h1>
          <BlurText
            className="page-sub"
            text="Choose the service, tell us about your car, and pick where the work happens. It takes less than a minute."
            delay={0.2}
          />
        </div>
      </section>

      <section className="container">
        <div className="checkout-grid">
          <form className="glass panel" onSubmit={onSubmit}>
            <div className="panel__head">
              <h3>Booking details</h3>
              <span className="pill">No payment now</span>
            </div>

            <div className="form-grid">
              <div className="field full">
                <label htmlFor="bk-service">Service</label>
                <select id="bk-service" className="input" value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — from {money(s.price)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="bk-name">Full name</label>
                <input id="bk-name" className="input" required placeholder="Alex Carter" value={form.name} onChange={(e) => setField('name', e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="bk-phone">Phone</label>
                <input id="bk-phone" className="input" required placeholder="+1 555 000 1234" value={form.phone} onChange={(e) => setField('phone', e.target.value)} />
              </div>
              <div className="field full">
                <label htmlFor="bk-car">Your car</label>
                <input id="bk-car" className="input" required placeholder="2019 Toyota Corolla 1.8" value={form.vehicle} onChange={(e) => setField('vehicle', e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="bk-date">Date</label>
                <input id="bk-date" className="input" type="date" required min={new Date().toISOString().slice(0, 10)} value={form.date} onChange={(e) => setField('date', e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="bk-time">Time slot</label>
                <select id="bk-time" className="input" value={form.time} onChange={(e) => setField('time', e.target.value)}>
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label>Where should we work?</label>
                <div className="place-toggle">
                  <button
                    type="button"
                    className={`place-option ${form.place === 'workshop' ? 'is-active' : ''}`}
                    onClick={() => setField('place', 'workshop')}
                  >
                    <Wrench size={18} />
                    <span>
                      <strong>At the workshop</strong>
                      <small className="muted">Drop your car with us</small>
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`place-option ${form.place === 'home' ? 'is-active' : ''}`}
                    onClick={() => setField('place', 'home')}
                  >
                    <Truck size={18} />
                    <span>
                      <strong>At my address</strong>
                      <small className="muted">We drive out to you</small>
                    </span>
                  </button>
                </div>
              </div>

              {form.place === 'home' && (
                <motion.div
                  className="field full"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <label htmlFor="bk-address">Your address</label>
                  <input id="bk-address" className="input" required placeholder="14 Piston Avenue, Detroit" value={form.address} onChange={(e) => setField('address', e.target.value)} />
                </motion.div>
              )}

              <div className="field full">
                <label htmlFor="bk-notes">Notes for the mechanic (optional)</label>
                <textarea id="bk-notes" className="input" placeholder="Any noise, warning light or recent problem…" value={form.notes} onChange={(e) => setField('notes', e.target.value)} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 22 }}>
              Confirm booking <ArrowRight size={16} />
            </button>
          </form>

          <aside className="checkout-right">
            <Reveal className="glass panel summary summary--sticky">
              <h3>Your selection</h3>
              <motion.div key={service.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <span className="pill pill-accent">{service.duration}</span>
                <h4 style={{ fontSize: '1.25rem', margin: '12px 0 6px' }}>{service.name}</h4>
                <p className="muted" style={{ fontSize: '0.92rem' }}>
                  {service.description}
                </p>
                <ul className="service-card__list" style={{ marginTop: 14 }}>
                  {service.includes.map((x) => (
                    <li key={x}>
                      <span className="tick" />
                      {x}
                    </li>
                  ))}
                </ul>
              </motion.div>
              <div className="summary__total">
                <span>From</span>
                <strong>{money(service.price)}</strong>
              </div>
              <div className="book-perks">
                <span>
                  <CalendarCheck size={15} /> Free reschedule
                </span>
                <span>
                  <MapPin size={15} /> Workshop or mobile visit
                </span>
                <span>
                  <Phone size={15} /> Call-back to confirm
                </span>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
