import { Component } from 'react';
import BrandMark from './BrandMark.jsx';

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Senja Kopi UI error:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="error-screen" role="alert">
        <BrandMark size={76} />
        <span className="eyebrow eyebrow--light">Senja Kopi</span>
        <h1>Halaman ini tersandung sebentar.</h1>
        <p>Muat ulang halaman untuk kembali menikmati senja—kami menunggumu.</p>
        <button type="button" className="btn btn--amber" onClick={() => window.location.reload()}>
          Muat Ulang Halaman
        </button>
      </div>
    );
  }
}
