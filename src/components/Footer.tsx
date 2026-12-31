import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useAccount } from '../store/useAccount';
import { useUI } from '../store/useUI';

export default function Footer() {
  const [email, setEmail] = useState('');
  const subscribed = useAccount((s) => s.newsletterEmail);
  const subscribe = useAccount((s) => s.subscribeNewsletter);
  const { setSwatchOpen, setTradeOpen, pushToast } = useUI();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      pushToast('Please enter a valid email address.', 'warn');
      return;
    }
    subscribe(email.trim());
    setEmail('');
    pushToast('Welcome to the FORMA Dispatch.', 'success');
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand-col">
          <Link className="brand light" to="/">
            <span className="brand-mark">F</span>
            <span>
              FORMA
              <small>LIVING</small>
            </span>
          </Link>
          <p className="footer-tagline">
            Considered architectural furniture crafted with honest materials, sculptural poise,
            and interactive 3D precision.
          </p>
          <div className="footer-newsletter">
            <span className="eyebrow light">THE FORMA DISPATCH</span>
            {subscribed ? (
              <p className="subscribed-note">
                <Check size={14} /> Subscribed as {subscribed}
              </p>
            ) : (
              <form onSubmit={onSubmit} className="newsletter-form">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email for private previews"
                  aria-label="Email for newsletter"
                  required
                />
                <button type="submit" aria-label="Subscribe">
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="footer-col">
          <b>COLLECTION</b>
          <Link to="/shop">All Furniture</Link>
          <Link to="/shop?category=Seating">Seating</Link>
          <Link to="/shop?category=Sofas">Sofas & Daybeds</Link>
          <Link to="/shop?category=Tables">Tables & Desks</Link>
          <Link to="/shop?category=Lighting">Lighting</Link>
          <Link to="/shop?category=Storage">Storage</Link>
        </div>

        <div className="footer-col">
          <b>EXPERIENCE</b>
          <Link to="/studio">3D Room Studio</Link>
          <Link to="/story">Our Philosophy</Link>
          <Link to="/journal">The Journal</Link>
          <Link to="/showrooms">Showrooms</Link>
          <button className="footer-link-btn" onClick={() => setSwatchOpen(true)}>
            Free Swatch Box
          </button>
          <button className="footer-link-btn" onClick={() => setTradeOpen(true)}>
            Trade & Architects
          </button>
        </div>

        <div className="footer-col">
          <b>CLIENT CARE</b>
          <Link to="/account">Order Tracking</Link>
          <Link to="/saved">Saved Pieces</Link>
          <a href="mailto:hello@formaliving.example">hello@formaliving.example</a>
          <span>Bengaluru · Mumbai · New Delhi</span>
          <span>White-Glove Pan-India Delivery</span>
          <span>10-Year Structural Warranty</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 FORMA LIVING · DEMO FLAGSHIP EXPERIENCE</span>
        <div className="footer-badges">
          <span>INR (₹)</span>
          <span>FSC CERTIFIED</span>
          <span>MADE IN INDIA</span>
          <span>POWERED BY ALVANTIX</span>
        </div>
      </div>
    </footer>
  );
}
