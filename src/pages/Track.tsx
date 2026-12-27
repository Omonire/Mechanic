import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Package, Search } from 'lucide-react';
import { ORDER_STEPS, STEP_MS, useStore } from '../context/StoreContext';
import { formatDate, money } from '../lib/storage';
import SplitText from '../components/bits/SplitText';
import BlurText from '../components/bits/BlurText';
import Reveal from '../components/bits/Reveal';
import Aurora from '../components/bits/Aurora';

export function statusOf(createdAt: number) {
  const elapsed = Date.now() - createdAt;
  const index = Math.min(ORDER_STEPS.length - 1, Math.max(0, Math.floor(elapsed / STEP_MS)));
  return { index, step: ORDER_STEPS[index], delivered: index === ORDER_STEPS.length - 1 };
}

export default function Track() {
  const { orders } = useStore();
  const [value, setValue] = useState('');
  const navigate = useNavigate();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const id = value.trim().toUpperCase();
    if (id) navigate(`/track/${encodeURIComponent(id)}`);
  };

  return (
    <>
      <section className="page-head" style={{ position: 'relative', overflow: 'hidden' }}>
        <Aurora />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow">Order tracking</span>
          <h1 className="page-title">
            <SplitText text="Follow your " by="word" /> <span className="gradient-text">delivery</span>
          </h1>
          <BlurText
            className="page-sub"
            text="Enter your order ID to see where your parts are right now. The demo delivery moves forward every few seconds."
            delay={0.2}
          />
        </div>
      </section>

      <section className="container">
        <form className="track-form glass" onSubmit={onSubmit}>
          <div className="shop-search" style={{ flex: 1 }}>
            <Search size={17} />
            <input
              className="shop-search__input"
              placeholder="Order ID, for example MC-482913"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-label="Order ID"
            />
          </div>
          <button className="btn btn-primary" type="submit">
            Track order <ArrowRight size={16} />
          </button>
        </form>

        <div className="section-head" style={{ marginTop: 56 }}>
          <div>
            <h2 className="section-title">Recent orders</h2>
            <p className="section-sub">Orders placed on this device.</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <Reveal>
            <div className="empty glass">
              <span className="empty__icon">
                <Package size={28} />
              </span>
              <h3>No orders yet</h3>
              <p className="muted">Place a demo order and it will show up here with live tracking.</p>
              <Link to="/parts" className="btn btn-primary">
                Shop spare parts <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="orders-list">
            {orders.map((o, i) => {
              const st = statusOf(o.createdAt);
              return (
                <Reveal key={o.id} delay={i * 0.06}>
                  <Link to={`/track/${o.id}`} className="order-row glass">
                    <span className="order-row__icon">
                      {st.delivered ? <Package size={22} /> : <MapPin size={22} />}
                    </span>
                    <div className="order-row__info">
                      <strong>{o.id}</strong>
                      <span className="muted">
                        {o.lines.length} {o.lines.length === 1 ? 'item' : 'items'} · {formatDate(new Date(o.createdAt).toISOString())}
                      </span>
                    </div>
                    <span className={`pill ${st.delivered ? 'pill-success' : 'pill-accent'}`}>
                      {!st.delivered && <span className="live-dot" style={{ width: 6, height: 6 }} />}
                      {st.step.label}
                    </span>
                    <span className="order-row__total">{money(o.total)}</span>
                    <ArrowRight size={16} className="muted" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
