import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Home as HomeIcon, MapPin, Package, Truck } from 'lucide-react';
import { ORDER_STEPS, STEP_MS, useStore } from '../context/StoreContext';
import { money } from '../lib/storage';
import Reveal from '../components/bits/Reveal';
import Aurora from '../components/bits/Aurora';
import { statusOf } from './Track';

const icons = [Check, Package, Truck, MapPin, HomeIcon];

export default function TrackOrder() {
  const { id } = useParams();
  const location = useLocation();
  const fresh = Boolean((location.state as { fresh?: boolean } | null)?.fresh);
  const { orders } = useStore();
  const order = orders.find((o) => o.id.toLowerCase() === (id ?? '').toLowerCase());
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!order) return;
    const t = window.setInterval(() => setTick((n) => n + 1), 200);
    return () => window.clearInterval(t);
  }, [order]);

  if (!order) {
    return (
      <section className="container" style={{ paddingTop: 96 }}>
        <div className="empty glass">
          <span className="empty__icon">
            <Package size={28} />
          </span>
          <h3>Order {id} was not found</h3>
          <p className="muted">Check the order ID, or pick one from your recent orders.</p>
          <Link to="/track" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to tracking
          </Link>
        </div>
      </section>
    );
  }

  const { index, step, delivered } = statusOf(order.createdAt);
  const elapsed = Date.now() - order.createdAt;
  const totalMs = STEP_MS * (ORDER_STEPS.length - 1);
  const progress = delivered ? 100 : Math.min(100, (elapsed / totalMs) * 100);
  const secondsLeft = delivered ? 0 : Math.max(0, Math.ceil((totalMs - elapsed) / 1000));

  return (
    <>
      <section className="page-head" style={{ position: 'relative', overflow: 'hidden' }}>
        <Aurora />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Link to="/track" className="link-muted" style={{ marginBottom: 18, display: 'inline-flex' }}>
            <ArrowLeft size={14} /> All orders
          </Link>
          <span className="eyebrow">Order {order.id}</span>
          <h1 className="page-title" style={{ fontSize: 'clamp(2rem, 4.4vw, 3.2rem)' }}>
            {step.label}
          </h1>
          <p className="page-sub">{step.detail}</p>
        </div>
      </section>

      <section className="container">
        {fresh && (
          <motion.div
            className="banner glass"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22 }}
          >
            <span className="banner__icon">
              <Check size={18} />
            </span>
            <div>
              <strong>Order placed. Thank you, {order.customer.name.split(' ')[0] || 'driver'}.</strong>
              <p className="muted">Your demo parcel is now moving. Watch the timeline below.</p>
            </div>
          </motion.div>
        )}

        <div className="checkout-grid">
          <div className="checkout-left">
            <div className="glass panel">
              <div className="panel__head">
                <h3>Delivery progress</h3>
                {delivered ? (
                  <span className="pill pill-success">Delivered</span>
                ) : (
                  <span className="pill pill-accent">
                    <span className="live-dot" style={{ width: 6, height: 6 }} />
                    ETA {secondsLeft}s
                  </span>
                )}
              </div>

              <div className="track-bar">
                <div className="track-bar__rail">
                  <motion.div
                    className="track-bar__fill"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4, ease: 'linear' }}
                  />
                  <motion.span
                    className="track-bar__van"
                    animate={{ left: `${progress}%` }}
                    transition={{ duration: 0.4, ease: 'linear' }}
                  >
                    <Truck size={16} />
                  </motion.span>
                </div>
              </div>

              <ol className="timeline">
                {ORDER_STEPS.map((s, i) => {
                  const done = i < index;
                  const active = i === index && !delivered;
                  const isDone = delivered || done;
                  const StepIcon = icons[i];
                  return (
                    <motion.li
                      key={s.label}
                      className={`timeline__step ${isDone ? 'is-done' : ''} ${active ? 'is-active' : ''}`}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * i }}
                    >
                      <span className="timeline__dot">
                        <StepIcon size={16} />
                      </span>
                      <div>
                        <strong>{s.label}</strong>
                        <p className="muted">{s.detail}</p>
                      </div>
                      {active && <span className="timeline__now">Now</span>}
                      {isDone && i !== index && <Check size={16} className="timeline__check" />}
                    </motion.li>
                  );
                })}
              </ol>
            </div>

            <div className="glass panel">
              <h3>Items</h3>
              <div className="cart-lines">
                {order.lines.map((l) => (
                  <div key={l.id} className="cart-line cart-line--static">
                    <div className="cart-line__info">
                      <strong>{l.name}</strong>
                      <span className="muted">Qty {l.qty}</span>
                    </div>
                    <span className="cart-line__price">{money(l.price * l.qty)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="checkout-right">
            <Reveal className="glass panel summary">
              <h3>Delivery to</h3>
              <p className="track-address">
                <strong>{order.customer.name}</strong>
                <br />
                {order.customer.address}
                <br />
                {order.customer.city}, {order.customer.zip}
                <br />
                <span className="muted">{order.customer.phone}</span>
              </p>
              <div className="summary__row">
                <span className="muted">Subtotal</span>
                <span>{money(order.subtotal)}</span>
              </div>
              <div className="summary__row">
                <span className="muted">Delivery</span>
                <span>{order.delivery === 0 ? <span className="free">Free</span> : money(order.delivery)}</span>
              </div>
              <div className="summary__total">
                <span>Total</span>
                <strong>{money(order.total)}</strong>
              </div>
              <Link to="/parts" className="btn btn-ghost btn-block">
                Continue shopping <ArrowRight size={16} />
              </Link>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
