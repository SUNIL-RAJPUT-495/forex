import React, { useEffect } from 'react';
import { CountdownTimer } from './CountdownTimer';
import { AlertTriangle } from 'lucide-react';

interface CriticalTaskScreenProps {
  timerSeconds: number;
  onTimerComplete: () => void;
  onContinue: () => void;
}

export const CriticalTaskScreen: React.FC<CriticalTaskScreenProps> = ({
  timerSeconds,
  onTimerComplete,
  onContinue
}) => {
  useEffect(() => {
    // Auto-transition after 2-3 seconds
    const timer = setTimeout(() => {
      onContinue();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onContinue]);

  return (
    <div className="min-h-screen bg-background text-foreground px-4 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-6 md:py-8 lg:py-12">
      <div className="max-w-4xl mx-auto">
        <div className="forex-card">
          <div className="forex-card-header text-center">
            <div className="flex justify-center mb-4">
              <AlertTriangle className="text-primary w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" />
            </div>
            <h1 className="text-primary text-lg sm:text-xl md:text-2xl font-bold uppercase">
              CRITICAL SYSTEM TASK GENERATED
            </h1>
          </div>
          
          <div className="forex-card-body text-center space-y-4 sm:space-y-6">
            <div className="bg-warning/20 border border-warning rounded-2xl p-3 sm:p-4 mx-auto max-w-md">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <AlertTriangle className="text-warning w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" />
                <span className="forex-warning uppercase font-bold">TIME REMAINING</span>
              </div>
              <CountdownTimer
                initialSeconds={timerSeconds}
                onComplete={onTimerComplete}
                className="text-center"
              />
            </div>
            
            <div className="space-y-3 sm:space-y-4">
              <p className="text-foreground text-sm sm:text-base">
                Your final system task has been generated and downloaded automatically. 
                Please complete this task within the specified time limit to avoid account suspension.
              </p>
            </div>
          </div>
          
          <div className="forex-card-footer">
            <button onClick={onContinue} className="btn-forex-primary w-full py-2 sm:py-3 text-sm sm:text-base">
              Continue to Verification
            </button>
          </div>
        </div>
      </div>
      
      <div className="fixed bottom-2 sm:bottom-4 left-0 right-0 text-center">
        <p className="forex-small text-xs sm:text-sm"> 2024 Forex Pro. All Rights Reserved.</p>
      </div>
    </div>
  );
};