import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Minus, Plus, ShieldCheck, Trash2, Truck } from 'lucide-react';
import { FREE_DELIVERY_AT, useStore } from '../context/StoreContext';
import { money } from '../lib/storage';
import Icon from '../components/Icon';
import SplitText from '../components/bits/SplitText';
import BlurText from '../components/bits/BlurText';
import Reveal from '../components/bits/Reveal';
import Aurora from '../components/bits/Aurora';

export default function Delivery() {
  const { cartDetailed, setQty, removeFromCart, subtotal, delivery, total, placeOrder, cartCount } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', zip: '' });
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const setField = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cartDetailed.length === 0 || busy) return;
    setBusy(true);
    const order = placeOrder(form);
    window.setTimeout(() => navigate(`/track/${order.id}`, { state: { fresh: true } }), 650);
  };

  const remaining = Math.max(0, FREE_DELIVERY_AT - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_AT) * 100);

  return (
    <>
      <section className="page-head" style={{ position: 'relative', overflow: 'hidden' }}>
        <Aurora />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow">Cart & checkout</span>
          <h1 className="page-title">
            <SplitText text="Your " by="word" /> <span className="gradient-text">garage bag</span>
          </h1>
          <BlurText
            className="page-sub"
            text="Check your parts, add a delivery address and place a demo order. Then watch it move in real time."
            delay={0.2}
          />
        </div>
      </section>

      <section className="container">
        {cartCount === 0 ? (
          <Reveal>
            <div className="empty glass">
              <span className="empty__icon">
                <Truck size={28} />
              </span>
              <h3>Your cart is empty</h3>
              <p className="muted">Browse the store and add the parts your car needs.</p>
              <Link to="/parts" className="btn btn-primary">
                Shop spare parts <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        ) : (
          <div className="checkout-grid">
            <div className="checkout-left">
              <div className="glass panel">
                <div className="panel__head">
                  <h3>Items ({cartCount})</h3>
                  <Link to="/parts" className="link-muted">
                    <ArrowLeft size={14} /> Add more parts
                  </Link>
                </div>
                <div className="cart-lines">
                  {cartDetailed.map(({ part, qty }) => (
                    <motion.div
                      key={part.id}
                      className="cart-line"
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <span className="cart-line__icon">
                        <Icon name={part.icon} size={26} />
                      </span>
                      <div className="cart-line__info">
                        <strong>{part.name}</strong>
                        <span className="muted">
                          {part.brand} · {part.category}
                        </span>
                      </div>
                      <div className="qty">
                        <button onClick={() => setQty(part.id, qty - 1)} aria-label={`Decrease ${part.name}`}>
                          <Minus size={14} />
                        </button>
                        <span>{qty}</span>
                        <button onClick={() => setQty(part.id, qty + 1)} aria-label={`Increase ${part.name}`}>
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="cart-line__price">{money(part.price * qty)}</span>
                      <button className="icon-btn" onClick={() => removeFromCart(part.id)} aria-label={`Remove ${part.name}`}>
                        <Trash2 size={16} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>

              <form className="glass panel" onSubmit={onSubmit} id="checkout-form">
                <div className="panel__head">
                  <h3>Delivery details</h3>
                  <span className="pill">Demo only</span>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="ck-name">Full name</label>
                    <input id="ck-name" className="input" required placeholder="Alex Carter" value={form.name} onChange={(e) => setField('name', e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="ck-email">Email</label>
                    <input id="ck-email" className="input" type="email" required placeholder="alex@example.com" value={form.email} onChange={(e) => setField('email', e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="ck-phone">Phone</label>
                    <input id="ck-phone" className="input" required placeholder="+1 555 000 1234" value={form.phone} onChange={(e) => setField('phone', e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="ck-zip">ZIP code</label>
                    <input id="ck-zip" className="input" required placeholder="10001" value={form.zip} onChange={(e) => setField('zip', e.target.value)} />
                  </div>
                  <div className="field full">
                    <label htmlFor="ck-address">Street address</label>
                    <input id="ck-address" className="input" required placeholder="14 Piston Avenue, Apt 3B" value={form.address} onChange={(e) => setField('address', e.target.value)} />
                  </div>
                  <div className="field full">
                    <label htmlFor="ck-city">City</label>
                    <input id="ck-city" className="input" required placeholder="Detroit" value={form.city} onChange={(e) => setField('city', e.target.value)} />
                  </div>
                </div>
              </form>
            </div>

            <aside className="checkout-right">
              <div className="glass panel summary">
                <h3>Order summary</h3>
                <div className="summary__row">
                  <span className="muted">Subtotal</span>
                  <span>{money(subtotal)}</span>
                </div>
                <div className="summary__row">
                  <span className="muted">Delivery</span>
                  <span>{delivery === 0 ? <span className="free">Free</span> : money(delivery)}</span>
                </div>
                <div className="summary__bar">
                  <div className="summary__bar-track">
                    <motion.div className="summary__bar-fill" animate={{ width: `${progress}%` }} transition={{ duration: 0.6, ease: 'easeOut' }} />
                  </div>
                  <small className="muted">
                    {remaining === 0 ? 'You unlocked free delivery.' : `Add ${money(remaining)} more for free delivery.`}
                  </small>
                </div>
                <div className="summary__total">
                  <span>Total</span>
                  <strong>{money(total)}</strong>
                </div>
                <button type="submit" form="checkout-form" className="btn btn-primary btn-block" disabled={busy}>
                  {busy ? 'Placing order…' : 'Place demo order'} {!busy && <ArrowRight size={16} />}
                </button>
                <p className="summary__safe muted">
                  <ShieldCheck size={15} /> No payment is taken. This is a demo checkout.
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
