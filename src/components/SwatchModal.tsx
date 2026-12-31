import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Package, X } from 'lucide-react';
import { useUI } from '../store/useUI';
import { useAccount } from '../store/useAccount';

const swatchOptions = [
  { name: 'Sand Bouclé', color: '#dfd6c8', group: 'Fabric' },
  { name: 'Alabaster Bouclé', color: '#ece7de', group: 'Fabric' },
  { name: 'Cocoa Bouclé', color: '#7d6754', group: 'Fabric' },
  { name: 'Natural Linen', color: '#c8b8a2', group: 'Fabric' },
  { name: 'Warm Terracotta', color: '#9c6e54', group: 'Fabric' },
  { name: 'Moss Velvet', color: '#616655', group: 'Fabric' },
  { name: 'Cognac Saddle Leather', color: '#8f5a36', group: 'Leather' },
  { name: 'American Walnut', color: '#6b4d35', group: 'Wood' },
  { name: 'Natural European Oak', color: '#b08e68', group: 'Wood' },
  { name: 'Smoked Oak', color: '#5f4936', group: 'Wood' },
  { name: 'Roman Travertine', color: '#d4c3aa', group: 'Stone' },
  { name: 'Brushed Brass', color: '#b4986c', group: 'Metal' },
];

export default function SwatchModal() {
  const { swatchOpen, setSwatchOpen, pushToast } = useUI();
  const addSwatchRequest = useAccount((s) => s.addSwatchRequest);
  const [selected, setSelected] = useState<string[]>(['Sand Bouclé', 'American Walnut', 'Roman Travertine']);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [done, setDone] = useState(false);

  const toggle = (name: string) => {
    setSelected((prev) =>
      prev.includes(name)
        ? prev.filter((x) => x !== name)
        : prev.length >= 5
        ? (pushToast('Select up to 5 complimentary samples.', 'warn'), prev)
        : [...prev, name]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selected.length) {
      pushToast('Please choose at least one swatch.', 'warn');
      return;
    }
    addSwatchRequest({
      fullName,
      email,
      address,
      swatches: swatchOptions.filter((s) => selected.includes(s.name)).map(({ name, color }) => ({ name, color })),
    });
    setDone(true);
    pushToast('Complimentary swatch kit queued!', 'success');
  };

  const close = () => {
    setSwatchOpen(false);
    setTimeout(() => setDone(false), 300);
  };

  return (
    <AnimatePresence>
      {swatchOpen && (
        <div className="overlay-root center" role="dialog" aria-modal="true" aria-label="Order free swatches">
          <motion.div
            className="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            className="form-modal wide"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <button className="modal-close" onClick={close} aria-label="Close">
              <X size={18} />
            </button>

            {done ? (
              <div className="modal-success">
                <div className="success-icon">
                  <Package size={24} />
                </div>
                <span className="eyebrow">DEMO REQUEST SAVED</span>
                <h2>Your swatch box is curated.</h2>
                <p>
                  We’ve recorded your {selected.length} samples in your Account portal under Swatch
                  Kits. In production, this dispatches complimentary within 48 hours.
                </p>
                <button className="button dark" onClick={close}>
                  CONTINUE EXPLORING
                </button>
              </div>
            ) : (
              <>
                <span className="eyebrow">COMPLIMENTARY SERVICE</span>
                <h2>Order a Material Swatch Box</h2>
                <p className="modal-sub">
                  Experience our Belgian bouclé, FSC hardwoods, honed travertine, and brushed brass
                  in your own daylight. Select up to 5 samples ({selected.length}/5 chosen).
                </p>

                <div className="swatch-picker-grid">
                  {swatchOptions.map((s) => {
                    const active = selected.includes(s.name);
                    return (
                      <button
                        type="button"
                        key={s.name}
                        className={`swatch-tile ${active ? 'active' : ''}`}
                        onClick={() => toggle(s.name)}
                      >
                        <span className="swatch-chip" style={{ background: s.color }}>
                          {active && <Check size={14} />}
                        </span>
                        <span className="swatch-meta">
                          <strong>{s.name}</strong>
                          <small>{s.group}</small>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <form className="modal-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <label>
                      Full name
                      <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" />
                    </label>
                    <label>
                      Email address
                      <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                    </label>
                  </div>
                  <label>
                    Delivery address & PIN code
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat / house, street, city, PIN"
                    />
                  </label>
                  <button type="submit" className="button dark full">
                    REQUEST COMPLIMENTARY SWATCH BOX ({selected.length})
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
