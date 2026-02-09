import React, { useState, useEffect } from 'react';
import { ForexModal } from './ForexModal';
import { Loader2 } from 'lucide-react';

interface LoadingModalProps {
  isOpen: boolean;
  title: string;
  amount: number;
  recipientName: string;
  onComplete: () => void;
  duration?: number;
}

export const LoadingModal: React.FC<LoadingModalProps> = ({
  isOpen,
  title,
  amount,
  recipientName,
  onComplete,
  duration = 3000
}) => {
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState('Initializing system...');

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setProgressText('Initializing system...');
      return;
    }

    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + (100 / (duration / 100));
        
        if (newProgress >= 50 && progressText === 'Initializing system...') {
          setProgressText('Generating slip...');
        }
        
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 100);
          return 100;
        }
        
        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isOpen, duration, onComplete, progressText]);

  return (
    <ForexModal isOpen={isOpen} className="text-center">
      <div className="space-y-6">
        <Loader2 size={48} className="text-primary mx-auto animate-spin-custom" />
        
        <div>
          <h2 className="forex-title mb-2">{title}</h2>
          <p className="forex-currency text-lg">Amount: ₹{amount.toLocaleString('en-IN')}</p>
          <p className="forex-currency">To: {recipientName}</p>
        </div>
        
        <div className="space-y-2">
          <p className="text-muted-foreground text-sm">
            Please do not close this window while processing
          </p>
          <p className="text-foreground text-sm">
            Complete this task within the specified time limit to avoid account suspension.
          </p>
        </div>
        
        <div className="space-y-2">
          <div className="progress-bar">
            <div 
              className="progress-fill bg-primary"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground">{progressText}</p>
        </div>
      </div>
    </ForexModal>
  );
};