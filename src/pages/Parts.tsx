import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus, Search, ShoppingBag, Star, Truck } from 'lucide-react';
import { categories, parts, type Category } from '../data/parts';
import { money } from '../lib/storage';
import { FREE_DELIVERY_AT, useStore } from '../context/StoreContext';
import Icon from '../components/Icon';
import TiltedCard from '../components/bits/TiltedCard';
import Reveal from '../components/bits/Reveal';
import SplitText from '../components/bits/SplitText';
import BlurText from '../components/bits/BlurText';
import Aurora from '../components/bits/Aurora';

export default function Parts() {
  const { addToCart, cartCount, subtotal } = useStore();
  const [category, setCategory] = useState<'All' | Category>('All');
  const [query, setQuery] = useState('');
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return parts.filter((p) => {
      const inCat = category === 'All' || p.category === category;
      const inQuery = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
      return inCat && inQuery;
    });
  }, [category, query]);

  const onAdd = (id: string) => {
    addToCart(id);
    setJustAdded(id);
    window.setTimeout(() => setJustAdded((cur) => (cur === id ? null : cur)), 1400);
  };

  return (
    <>
      <section className="page-head" style={{ position: 'relative', overflow: 'hidden' }}>
        <Aurora />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow">Spare parts store</span>
          <h1 className="page-title">
            <SplitText text="Genuine parts. " by="word" /> <span className="gradient-text">Delivered fast.</span>
          </h1>
          <BlurText
            className="page-sub"
            text="Top brands, clear prices and a demo delivery you can watch move from our warehouse to your door."
            delay={0.25}
          />
        </div>
      </section>

      <section className="container">
        <div className="shop-bar glass">
          <div className="shop-search">
            <Search size={17} />
            <input
              className="shop-search__input"
              placeholder="Search parts or brands…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search parts"
            />
          </div>
          <div className="shop-cats">
            {categories.map((c) => (
              <button key={c} className={`chip ${category === c ? 'is-active' : ''}`} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="shop-note">
          <Truck size={15} />
          Free delivery on orders over {money(FREE_DELIVERY_AT)} · <span className="muted">{filtered.length} parts</span>
        </div>

        {filtered.length === 0 ? (
          <div className="empty glass">
            <h3>No parts match that search</h3>
            <p className="muted">Try another name or clear the filter.</p>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="parts-grid">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.06}>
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
                      <p className="part-card__desc muted">{p.description}</p>
                      <div className="part-card__rating">
                        <Star size={14} /> {p.rating.toFixed(1)} <span className="muted">({p.reviews})</span>
                        <span className="part-card__stock">{p.stock} in stock</span>
                      </div>
                      <div className="part-card__foot">
                        <div>
                          <span className="part-card__price">{money(p.price)}</span>
                          {p.oldPrice && <span className="part-card__old">{money(p.oldPrice)}</span>}
                        </div>
                        <motion.button
                          className={`btn btn-sm ${justAdded === p.id ? 'btn-added' : 'btn-primary'}`}
                          onClick={() => onAdd(p.id)}
                          whileTap={{ scale: 0.92 }}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {justAdded === p.id ? (
                              <motion.span
                                key="added"
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                className="btn-inner"
                              >
                                <Check size={15} /> Added
                              </motion.span>
                            ) : (
                              <motion.span
                                key="add"
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                className="btn-inner"
                              >
                                <Plus size={15} /> Add
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      </div>
                    </div>
                  </article>
                </TiltedCard>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            className="cart-float"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          >
            <Link to="/delivery" className="cart-float__inner">
              <span className="cart-float__bag">
                <ShoppingBag size={18} />
                <span className="cart-float__count">{cartCount}</span>
              </span>
              <span className="cart-float__text">
                <strong>{money(subtotal)}</strong>
                <small>{subtotal >= FREE_DELIVERY_AT ? 'Free delivery unlocked' : `${money(FREE_DELIVERY_AT - subtotal)} to free delivery`}</small>
              </span>
              <span className="btn btn-primary btn-sm">View cart</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
