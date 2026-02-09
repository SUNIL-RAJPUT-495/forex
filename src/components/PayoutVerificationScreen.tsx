import React, { useState } from 'react';
import { CountdownTimer } from './CountdownTimer';
import { UploadBox } from './UploadBox';
import { X, Check, AlertTriangle } from 'lucide-react';

interface PayoutVerificationScreenProps {
  investorName: string;
  gstAmount: number;
  profitAmount: number;
  lastTaskAmount: number;
  bonusAmount: number;
  totalAmount: number;
  timerSeconds: number;
  onClose: () => void;
  onTimerComplete: () => void;
  onVerifyScreenshot: () => void;
}

export const PayoutVerificationScreen: React.FC<PayoutVerificationScreenProps> = ({
  investorName,
  gstAmount,
  profitAmount,
  lastTaskAmount,
  bonusAmount,
  totalAmount,
  timerSeconds,
  onClose,
  onTimerComplete,
  onVerifyScreenshot
}) => {
  const [isUploaded, setIsUploaded] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');

  const handleUpload = (fileName: string) => {
    setIsUploaded(true);
    setUploadedFileName(fileName);
  };

  return (
    <div className="min-h-screen bg-background text-foreground px-4 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-6 md:py-8 lg:py-12">
      <div className="max-w-4xl mx-auto">
        <div className="forex-card">
          <div className="forex-card-header">
            <div className="flex justify-between items-center">
              <h1 className="forex-title text-xl sm:text-2xl md:text-3xl">Payout Verification</h1>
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
            
            <div className="space-y-3 sm:space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Investor Name:</span>
                <div className="flex items-center space-x-2">
                  <span className="forex-currency text-sm sm:text-base">{investorName}</span>
                  <Check className="w-4 h-4 sm:w-4 sm:h-4 text-success" />
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">GST Amount:</span>
                <span className="forex-currency text-sm sm:text-base">₹{gstAmount.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Profit Amount:</span>
                <span className="forex-currency text-sm sm:text-base">₹{profitAmount.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Last Task Amount:</span>
                <span className="forex-currency text-sm sm:text-base">₹{lastTaskAmount.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Bonus Amount:</span>
                <span className="forex-currency text-sm sm:text-base">₹{bonusAmount.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center pt-2 sm:pt-3 border-t border-primary">
                <span className="text-foreground text-sm sm:text-base font-semibold">Total Amount:</span>
                <span className="forex-currency text-base sm:text-lg font-bold">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            {/* Warning Notice */}
            <div className="bg-danger text-danger-foreground rounded-2xl p-3 sm:p-4">
              <div className="flex items-start space-x-2 sm:space-x-3">
                <AlertTriangle className="text-danger-foreground mt-1 flex-shrink-0 w-5 h-5 sm:w-5 sm:h-5" />
                <div>
                  <p className="font-bold mb-2 text-sm sm:text-base">IMPORTANT NOTICE:</p>
                  <p className="text-xs sm:text-sm">
                    Please upload the original Last Task Payment screenshot. 
                    Using edited or fake screenshots will result in permanent account closure.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3 sm:space-y-4">
              <UploadBox
                text="Click or Drop Last Task Payment Screenshot Here"
                onUpload={handleUpload}
                isUploaded={isUploaded}
                icon="cloud"
              />
              {uploadedFileName && (
                <p className="text-success text-xs sm:text-sm mt-2">Uploaded: {uploadedFileName}</p>
              )}
            </div>
          </div>
          
          <div className="forex-card-footer">
            <button
              onClick={onVerifyScreenshot}
              disabled={!isUploaded}
              className="btn-forex-primary w-full py-2 sm:py-3 text-sm sm:text-base"
            >
              Verify Screenshot
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};