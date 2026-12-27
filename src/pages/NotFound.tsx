import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Aurora from '../components/bits/Aurora';
import GradientText from '../components/bits/GradientText';

export default function NotFound() {
  return (
    <section className="container" style={{ position: 'relative', overflow: 'hidden', paddingTop: 120 }}>
      <Aurora />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 560, margin: '0 auto' }}>
        <span className="eyebrow" style={{ justifyContent: 'center' }}>
          Error 404
        </span>
        <h1 className="page-title" style={{ fontSize: 'clamp(3rem, 9vw, 6rem)' }}>
          <GradientText>Wrong turn.</GradientText>
        </h1>
        <p className="page-sub" style={{ margin: '16px auto 28px' }}>
          This page does not exist. Let us get you back on the road.
        </p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
    </section>
  );
}
