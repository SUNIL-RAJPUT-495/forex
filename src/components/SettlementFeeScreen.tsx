import React, { useState } from 'react';
import { UploadBox } from './UploadBox';
import { ForexModal } from './ForexModal';
import { AlertTriangle, CheckCircle } from 'lucide-react';

interface SettlementFeeScreenProps {
  investorName: string;
  gstAmount: number;
  lastTaskAmount: number;
  profitAmount: number;
  bonusAmount: number;
  processingBonus: number;
  settlementFee: number;
  grandTotal: number;
}

export const SettlementFeeScreen: React.FC<SettlementFeeScreenProps> = ({
  investorName,
  gstAmount,
  lastTaskAmount,
  profitAmount,
  bonusAmount,
  processingBonus,
  settlementFee,
  grandTotal
}) => {
  const [isUploaded, setIsUploaded] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleUpload = (fileName: string) => {
    setIsUploaded(true);
    setUploadedFileName(fileName);
  };

  const handleVerifySettlement = () => {
    if (!isUploaded) {
      alert('Please upload settlement fee payment screenshot');
      return;
    }
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground px-4 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-6 md:py-8 lg:py-12">
      <div className="max-w-4xl mx-auto">
        <div className="forex-card">
          <div className="forex-card-header text-center">
            <h1 className="forex-title text-xl sm:text-2xl md:text-3xl">Settlement Fee Payment</h1>
          </div>
          
          <div className="forex-card-body space-y-4 sm:space-y-6">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Investor Name:</span>
                <span className="forex-currency text-sm sm:text-base">{investorName}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">GST Amount:</span>
                <span className="forex-currency text-sm sm:text-base">₹{gstAmount.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Last Task Amount:</span>
                <span className="forex-currency text-sm sm:text-base">₹{lastTaskAmount.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Profit Amount:</span>
                <span className="forex-currency text-sm sm:text-base">₹{profitAmount.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Bonus Amount:</span>
                <span className="forex-currency text-sm sm:text-base">₹{bonusAmount.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Processing Fees:</span>
                <span className="forex-currency text-sm sm:text-base">+ ₹{processingBonus.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-foreground text-sm sm:text-base">Settlement Fees:</span>
                <span className="forex-currency text-sm sm:text-base">+ ₹{settlementFee.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center pt-3 sm:pt-4 border-t border-primary">
                <span className="text-foreground text-sm sm:text-base font-bold sm:text-lg">Grand Total:</span>
                <span className="forex-currency text-base sm:text-xl font-bold">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex justify-between items-center pt-2 sm:pt-3">
                <span className="text-foreground text-sm sm:text-base font-semibold">Total Settlement Fees:</span>
                <span className="forex-currency text-sm sm:text-base font-semibold text-warning">₹{(processingBonus + settlementFee).toLocaleString('en-IN')}</span>
              </div>
            </div>
            
            {/* Warning Notice */}
            <div className="bg-danger text-danger-foreground rounded-2xl p-3 sm:p-4">
              <div className="flex items-start space-x-2 sm:space-x-3">
                <AlertTriangle className="text-danger-foreground mt-1 flex-shrink-0 w-5 h-5 sm:w-5 sm:h-5" />
                <div>
                  <p className="font-bold mb-2 text-sm sm:text-base">IMPORTANT NOTICE:</p>
                  <p className="text-xs sm:text-sm">
                    Settlement fee and processing bonus have been added to expedite your payment process.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3 sm:space-y-4">
              <UploadBox
                text="Upload Settlement Fee Payment Screenshot"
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
              onClick={handleVerifySettlement}
              disabled={!isUploaded}
              className="btn-forex-primary w-full py-2 sm:py-3 text-sm sm:text-base"
            >
              Verify Settlement Amount
            </button>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <ForexModal isOpen={showSuccess}>
        <div className="text-center space-y-4 sm:space-y-6">
          <CheckCircle className="text-success mx-auto w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" />
          <div>
            <h2 className="forex-title text-success mb-2 text-lg sm:text-xl md:text-2xl">Settlement Verified!</h2>
            <p className="forex-currency text-base sm:text-lg">Withdrawal Processed</p>
          </div>
          <p className="text-foreground text-sm sm:text-base">
            Your withdrawal of ₹{grandTotal.toLocaleString('en-IN')} has been successfully processed.
          </p>
          <p className="forex-small text-xs sm:text-sm">
            Thank you for using Forex Pro. Your funds will be transferred within 24-48 hours.
          </p>
        </div>
      </ForexModal>
    </div>
  );
};