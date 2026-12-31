import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { useUI } from '../store/useUI';

type Msg = {
  id: string;
  role: 'bot' | 'user';
  text: string;
  link?: { label: string; to: string };
};

const starterMsgs: Msg[] = [
  {
    id: 'm1',
    role: 'bot',
    text: 'Welcome to FORMA Studio. I can help you pair finishes, check delivery windows, or guide you to the right piece for your space.',
  },
];

const quickPrompts = [
  'Best sofa for a compact room',
  'Order free fabric swatches',
  'How long is delivery?',
  'Promo codes available',
];

function replyFor(q: string): Msg {
  const s = q.toLowerCase();
  if (s.includes('swatch') || s.includes('sample') || s.includes('fabric')) {
    return {
      id: `b-${Date.now()}`,
      role: 'bot',
      text: 'You can order up to 5 complimentary swatches of our Belgian bouclé, linen, walnut, oak, travertine, and brushed brass.',
      link: { label: 'Explore Collection', to: '/shop' },
    };
  }
  if (s.includes('sofa') || s.includes('compact') || s.includes('living')) {
    return {
      id: `b-${Date.now()}`,
      role: 'bot',
      text: 'For compact spaces, the Sunday Modular Sofa in 200 cm paired with the Forma Stone Side Table keeps great circulation flow. Try laying it out in our 3D Room Studio!',
      link: { label: 'Open 3D Room Studio', to: '/studio' },
    };
  }
  if (s.includes('deliver') || s.includes('ship') || s.includes('lead')) {
    return {
      id: `b-${Date.now()}`,
      role: 'bot',
      text: 'In-stock pieces ship within 7–14 days with white-glove placement (free above ₹75,000). Made-to-order pieces like Sunday Sofa take 8–10 weeks.',
      link: { label: 'Track Orders', to: '/account' },
    };
  }
  if (s.includes('promo') || s.includes('code') || s.includes('discount') || s.includes('offer')) {
    return {
      id: `b-${Date.now()}`,
      role: 'bot',
      text: 'Demo codes active in checkout: FORMA10 (10% off), WELCOME5000 (₹5,000 off above ₹40,000), and TRADE15 (15% off for architects & designers).',
      link: { label: 'View Bag', to: '/cart' },
    };
  }
  if (s.includes('showroom') || s.includes('visit') || s.includes('store')) {
    return {
      id: `b-${Date.now()}`,
      role: 'bot',
      text: 'We have flagship galleries in Bengaluru (Indiranagar), Mumbai (Kala Ghoda), and New Delhi (Mehrauli). Private styling sessions are complimentary.',
      link: { label: 'Book a Visit', to: '/showrooms' },
    };
  }
  return {
    id: `b-${Date.now()}`,
    role: 'bot',
    text: 'I’d recommend starting in our 3D Room Studio to test exact footprints, or inspecting any piece in live 3D with lighting mood controls.',
    link: { label: 'Browse All Pieces', to: '/shop' },
  };
}

export default function ConciergeWidget() {
  const { conciergeOpen, setConciergeOpen, setSwatchOpen } = useUI();
  const [msgs, setMsgs] = useState<Msg[]>(starterMsgs);
  const [input, setInput] = useState('');

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMsgs((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: clean }, replyFor(clean)]);
    setInput('');
    if (clean.toLowerCase().includes('swatch')) {
      setTimeout(() => setSwatchOpen(true), 700);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div className="concierge-anchor">
      <AnimatePresence>
        {conciergeOpen && (
          <motion.div
            className="concierge-panel"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <div className="concierge-head">
              <div>
                <Sparkles size={14} />
                <span>
                  <strong>FORMA Concierge</strong>
                  <small>Studio Advisory</small>
                </span>
              </div>
              <button
                className="icon-btn"
                onClick={() => setConciergeOpen(false)}
                aria-label="Close concierge"
              >
                <X size={16} />
              </button>
            </div>
            <div className="concierge-msgs">
              {msgs.map((m) => (
                <div key={m.id} className={`c-msg ${m.role}`}>
                  <p>{m.text}</p>
                  {m.link && (
                    <Link to={m.link.to} onClick={() => setConciergeOpen(false)}>
                      {m.link.label} <ArrowUpRight size={12} />
                    </Link>
                  )}
                </div>
              ))}
            </div>
            <div className="concierge-prompts">
              {quickPrompts.map((p) => (
                <button key={p} onClick={() => send(p)}>
                  {p}
                </button>
              ))}
            </div>
            <form className="concierge-input" onSubmit={onSubmit}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about finishes, sizing, delivery..."
              />
              <button type="submit" aria-label="Send">
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className="concierge-fab"
        onClick={() => setConciergeOpen(!conciergeOpen)}
        aria-label="Open Studio Concierge"
      >
        {conciergeOpen ? <X size={19} /> : <MessageSquare size={18} />}
        <span>Studio Help</span>
      </button>
    </div>
  );
}
