import React, { useState } from 'react';
import { UploadBox } from './UploadBox';
import { X, Check } from 'lucide-react';

interface PaymentDetailsScreenProps {
  investorName: string;
  gstAmount: number;
  profitAmount: number;
  lastTaskAmount: number;
  bonusAmount: number;
  totalAmount: number;
  onClose: () => void;
  onSubmit: (upiId: string) => void;
}

export const PaymentDetailsScreen: React.FC<PaymentDetailsScreenProps> = ({
  investorName,
  gstAmount,
  profitAmount,
  lastTaskAmount,
  bonusAmount,
  totalAmount,
  onClose,
  onSubmit
}) => {
  const [upiId, setUpiId] = useState('');
  const [isUploaded, setIsUploaded] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');

  const handleUpload = (fileName: string) => {
    setIsUploaded(true);
    setUploadedFileName(fileName);
  };

  const handleSubmit = () => {
    if (!upiId.trim()) {
      alert('Please enter your UPI ID');
      return;
    }
    if (!isUploaded) {
      alert('Please upload your investment proof');
      return;
    }
    onSubmit(upiId);
  };

  const canSubmit = upiId.trim() && isUploaded;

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
                <div className="flex items-center space-x-2">
                  <span className="forex-currency text-sm sm:text-base">₹{gstAmount.toLocaleString('en-IN')}</span>
                  <Check className="w-4 h-4 sm:w-4 sm:h-4 text-success" />
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Profit Amount:</span>
                <div className="flex items-center space-x-2">
                  <span className="forex-currency text-sm sm:text-base">₹{profitAmount.toLocaleString('en-IN')}</span>
                  <Check className="w-4 h-4 sm:w-4 sm:h-4 text-success" />
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Last Task Amount:</span>
                <div className="flex items-center space-x-2">
                  <span className="forex-currency text-sm sm:text-base">₹{lastTaskAmount.toLocaleString('en-IN')}</span>
                  <Check className="w-4 h-4 sm:w-4 sm:h-4 text-success" />
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Bonus Amount:</span>
                <div className="flex items-center space-x-2">
                  <span className="forex-currency text-sm sm:text-base">₹{bonusAmount.toLocaleString('en-IN')}</span>
                  <Check className="w-4 h-4 sm:w-4 sm:h-4 text-success" />
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-2 sm:pt-3 border-t border-primary">
                <span className="text-foreground font-semibold text-sm sm:text-base">Total Amount:</span>
                <span className="forex-currency text-base sm:text-lg font-bold">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-foreground mb-2 text-sm sm:text-base">Enter your UPI ID:</label>
                <input
                  type="text"
                  placeholder="Enter your UPI ID"
                  className="forex-input"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
              </div>
              
              <div>
                <UploadBox
                  text="Click or drop your investment proof here"
                  onUpload={handleUpload}
                  isUploaded={isUploaded}
                  icon="upload"
                />
                {uploadedFileName && (
                  <p className="text-success text-xs sm:text-sm mt-2">Uploaded: {uploadedFileName}</p>
                )}
              </div>
            </div>
          </div>
          
          <div className="forex-card-footer">
            <button
              onClick={handleSubmit}
              disabled={!canSubmit}
              className="btn-forex-primary w-full py-2 sm:py-3 text-sm sm:text-base"
            >
              Submit Details
            </button>
          </div>
        </div>
      </div>
      
      <div className="text-center p-3 sm:p-4">
        <p className="forex-small text-xs sm:text-sm">© 2024 Forex Pro. All Rights Reserved.</p>
      </div>
    </div>
  );
};