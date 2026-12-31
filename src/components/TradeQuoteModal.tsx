import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useUI } from '../store/useUI';

export default function TradeQuoteModal() {
  const { tradeOpen, setTradeOpen, pushToast } = useUI();
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
    pushToast('Trade inquiry submitted (demo).', 'success');
  };

  const close = () => {
    setTradeOpen(false);
    setTimeout(() => setDone(false), 300);
  };

  return (
    <AnimatePresence>
      {tradeOpen && (
        <div className="overlay-root center" role="dialog" aria-modal="true" aria-label="Trade quote">
          <motion.div
            className="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            className="form-modal"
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
                  <Check size={24} />
                </div>
                <span className="eyebrow">TRADE DESK</span>
                <h2>We’ve received your brief.</h2>
                <p>
                  Our trade specialists respond within one business day with CAD/GLB files, custom
                  dimensions, and tiered pricing. Tip: use code <b>TRADE15</b> at checkout in this
                  demo.
                </p>
                <button className="button dark" onClick={close}>
                  DONE
                </button>
              </div>
            ) : (
              <>
                <span className="eyebrow">ARCHITECTS & DESIGNERS</span>
                <h2>Trade Program & Project Quotes</h2>
                <p className="modal-sub">
                  Dedicated 15% trade privilege, custom COM upholstery, CAD/3D assets, and project
                  white-glove staging.
                </p>
                <form className="modal-form" onSubmit={submit}>
                  <div className="form-row">
                    <label>
                      Your name
                      <input required placeholder="Priya Nair" />
                    </label>
                    <label>
                      Studio / firm
                      <input required placeholder="Atelier North" />
                    </label>
                  </div>
                  <div className="form-row">
                    <label>
                      Email
                      <input type="email" required placeholder="studio@example.com" />
                    </label>
                    <label>
                      Project city
                      <input required placeholder="Bengaluru" />
                    </label>
                  </div>
                  <label>
                    Estimated budget
                    <select defaultValue="5-15L">
                      <option value="under-5L">Under ₹5,00,000</option>
                      <option value="5-15L">₹5,00,000 – ₹15,00,000</option>
                      <option value="15L+">₹15,00,000+</option>
                    </select>
                  </label>
                  <label>
                    Project notes
                    <textarea rows={3} placeholder="Tell us about pieces, custom widths, or timeline..." />
                  </label>
                  <button type="submit" className="button dark full">
                    REQUEST TRADE QUOTE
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
