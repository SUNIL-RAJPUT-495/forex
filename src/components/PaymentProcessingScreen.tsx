import React, { useState } from 'react';
import { CountdownTimer } from './CountdownTimer';
import { ForexModal } from './ForexModal';
import { X, Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface PaymentProcessingScreenProps {
  investorName: string;
  totalAmount: number;
  timerSeconds: number;
  onClose: () => void;
  onTimerComplete: () => void;
  onPaySettlement: () => void;
}

export const PaymentProcessingScreen: React.FC<PaymentProcessingScreenProps> = ({
  investorName,
  totalAmount,
  timerSeconds,
  onClose,
  onTimerComplete,
  onPaySettlement
}) => {
  const [showDelayWarning, setShowDelayWarning] = useState(false);

  const handleWaitOption = () => {
    setShowDelayWarning(true);
  };

  const closeDelayWarning = () => {
    setShowDelayWarning(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground px-4 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-6 md:py-8 lg:py-12">
      <div className="max-w-4xl mx-auto">
        <div className="forex-card">
          <div className="forex-card-header">
            <div className="flex justify-between items-center">
              <h1 className="forex-title text-xl sm:text-2xl md:text-3xl">Payment Details</h1>
              <button onClick={onClose} className="text-primary hover:text-primary/80 p-1">
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
          
          <div className="forex-card-body space-y-4 sm:space-y-6">
            {/* Timer Display */}
            <div className="bg-warning/20 border border-warning rounded-2xl p-3 sm:p-4 text-center mx-auto max-w-md">
              <CountdownTimer
                initialSeconds={timerSeconds}
                onComplete={onTimerComplete}
                className="text-center"
              />
            </div>
            
            <div className="text-center space-y-4 sm:space-y-6">
              <Loader2 className="text-primary mx-auto animate-spin-custom w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" />
              
              <div>
                <h2 className="forex-title text-lg sm:text-xl md:text-2xl mb-2">Processing Payment</h2>
                <p className="forex-currency text-base sm:text-lg">Amount: ₹{totalAmount.toLocaleString('en-IN')}</p>
                <p className="forex-currency text-sm sm:text-base">To: {investorName}</p>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <p className="text-muted-foreground text-xs sm:text-sm">
                  Please do not close this window while processing
                </p>
                <p className="text-foreground text-xs sm:text-sm">
                  Complete this task within the specified time limit to avoid account suspension.
                </p>
              </div>
            </div>
          </div>
          
          <div className="forex-card-footer space-y-3 sm:space-y-4">
            <button
              onClick={onPaySettlement}
              className="btn-forex-primary w-full py-2 sm:py-3 text-sm sm:text-base"
            >
              Pay Settlement
            </button>
            
            <button
              onClick={handleWaitOption}
              className="btn-forex-danger w-full py-2 sm:py-3 text-sm sm:text-base"
            >
              Wait 10-15 Working Days
            </button>
          </div>
        </div>
      </div>

      {/* Delay Warning Modal */}
      <ForexModal isOpen={showDelayWarning} onClose={closeDelayWarning} showClose>
        <div className="text-center space-y-3 sm:space-y-4">
          <h3 className="forex-title text-lg sm:text-xl">Processing Delay Notice</h3>
          <p className="text-foreground text-sm sm:text-base">
            Choosing to wait will delay your payment by 10-15 working days. 
            During this time, market fluctuations may affect your final amount.
          </p>
          <p className="forex-warning text-sm sm:text-base">
            We recommend paying the settlement fee for immediate processing.
          </p>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <button onClick={closeDelayWarning} className="btn-forex-primary flex-1 py-2 text-sm sm:text-base">
              Go Back
            </button>
            <button 
              onClick={() => {
                closeDelayWarning();
                toast({
                  title: "Payment Delayed",
                  description: "Your payment has been scheduled for 10-15 working days.",
                  className: "bg-warning text-warning-foreground"
                });
              }} 
              className="btn-forex-danger flex-1 py-2 text-sm sm:text-base"
            >
              Confirm Wait
            </button>
          </div>
        </div>
      </ForexModal>
    </div>
  );
};