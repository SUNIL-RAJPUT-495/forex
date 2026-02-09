import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  initialSeconds: number;
  onComplete: () => void;
  className?: string;
  showWarning?: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  initialSeconds,
  onComplete,
  className = '',
  showWarning = true
}) => {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) {
      onComplete();
      return;
    }

    const timer = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds, onComplete]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isWarning = showWarning && seconds <= 300; // Warning when 5 minutes or less

  return (
    <div className={`${className} ${isWarning ? 'animate-pulse-warning' : ''}`}>
      <div className={`text-2xl font-bold ${isWarning ? 'text-danger' : 'text-warning'}`}>
        {formatTime(seconds)}
      </div>
    </div>
  );
};