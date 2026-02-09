import React from 'react';
import { X } from 'lucide-react';

interface ForexModalProps {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  showClose?: boolean;
  className?: string;
}

export const ForexModal: React.FC<ForexModalProps> = ({
  isOpen,
  onClose,
  children,
  showClose = false,
  className = ''
}) => {
  if (!isOpen) return null;

  return (
    <div className="forex-modal">
      <div className={`forex-modal-content ${className}`}>
        {showClose && onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-primary hover:text-primary/80 transition-colors"
          >
            <X size={24} />
          </button>
        )}
        {children}
      </div>
    </div>
  );
};