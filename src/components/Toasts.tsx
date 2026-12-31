import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, X } from 'lucide-react';
import { useUI } from '../store/useUI';

export default function Toasts() {
  const { toasts, dismissToast } = useUI();
  return (
    <div className="toast-stack" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            className={`toast ${t.tone || 'dark'}`}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
          >
            {t.tone === 'success' ? <Check size={14} /> : <Info size={14} />}
            <span>{t.message}</span>
            <button onClick={() => dismissToast(t.id)} aria-label="Dismiss notification">
              <X size={13} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
