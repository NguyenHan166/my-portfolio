import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT } from '../../utils/motion';
import { MaterialIcon } from './MaterialIcon';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={title ?? 'Dialog'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-obsidian/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            key="modal-panel"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 4 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className={`w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto rounded-3xl bg-obsidian/95 backdrop-blur-2xl border border-light-on-primary/20 glass-surface p-gutter-lg flex flex-col gap-gutter-md`}
            onClick={(e) => e.stopPropagation()}
          >
            {(title || subtitle) && (
              <header className="flex items-start justify-between gap-gutter-md pb-gutter-sm border-b border-light-on-primary/10">
                <div className="flex flex-col gap-gutter-xs">
                  {subtitle && (
                    <span className="font-mono text-mono-xs text-dark-primary uppercase">
                      {subtitle}
                    </span>
                  )}
                  {title && (
                    <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase leading-none">
                      {title}
                    </h2>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 text-dark-on-surface flex items-center justify-center shrink-0 tactile-press"
                >
                  <MaterialIcon name="close" className="text-title-md" />
                </button>
              </header>
            )}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
