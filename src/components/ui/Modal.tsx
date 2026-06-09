import { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-void-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative bg-gradient-card border border-white/10 rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto animate-scale-in">
        {title && (
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-heading font-bold text-starlight">{title}</h2>
            <button onClick={onClose} className="text-mist hover:text-starlight transition-colors text-2xl leading-none">&times;</button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
