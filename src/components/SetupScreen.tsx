import React, { useState } from 'react';
import { StatusBar } from './StatusBar';
import { toast } from '@/hooks/use-toast';

interface SetupScreenProps {
  onComplete: (data: {
    investorName: string;
    gstAmount: number;
    profitAmount: number;
    lastTaskAmount: number;
    bonusAmount: number;
    processingBonus: number;
    settlementFee: number;
  }) => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    investorName: '',
    gstAmount: '',
    profitAmount: '',
    lastTaskAmount: '',
    bonusAmount: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateAndProceed = () => {
    // Validate all fields are filled
    const requiredFields = Object.entries(formData);
    for (const [key, value] of requiredFields) {
      if (!value.trim()) {
        toast({
          variant: "destructive",
          title: "Validation Error",
          description: `Please enter ${key.replace(/([A-Z])/g, ' $1').toLowerCase()}`
        });
        return;
      }
    }

    // Validate numeric fields are positive numbers
    const numericFields = ['gstAmount', 'profitAmount', 'lastTaskAmount', 'bonusAmount'];
    for (const field of numericFields) {
      const value = parseFloat(formData[field as keyof typeof formData]);
      if (isNaN(value) || value <= 0) {
        toast({
          variant: "destructive",
          title: "Validation Error",
          description: `${field.replace(/([A-Z])/g, ' $1')} must be a positive number`
        });
        return;
      }
    }

    // All validations passed
    onComplete({
      investorName: formData.investorName,
      gstAmount: parseFloat(formData.gstAmount),
      profitAmount: parseFloat(formData.profitAmount),
      lastTaskAmount: parseFloat(formData.lastTaskAmount),
      bonusAmount: parseFloat(formData.bonusAmount),
      processingBonus: 1932,
      settlementFee: 9934
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground px-4 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-6 md:py-8 lg:py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="forex-title text-center mb-6 sm:mb-8 text-2xl sm:text-3xl md:text-4xl">Enter Your Investment Details</h1>
        
        <div className="forex-card">
          <div className="forex-card-header">
            <h2 className="text-lg sm:text-xl font-semibold text-primary">Investment Information</h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">Please provide your investment details to proceed</p>
          </div>
          
          <div className="forex-card-body space-y-4 sm:space-y-6">
          <div>
            <label className="block text-foreground mb-2">Investor Name</label>
            <input
              type="text"
              placeholder="e.g., Gjkk"
              className="forex-input"
              value={formData.investorName}
              onChange={(e) => handleInputChange('investorName', e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-foreground mb-2">GST Amount</label>
            <input
              type="number"
              placeholder="e.g., 88999"
              className="forex-input"
              value={formData.gstAmount}
              onChange={(e) => handleInputChange('gstAmount', e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-foreground mb-2">Profit Amount</label>
            <input
              type="number"
              placeholder="e.g., 8969"
              className="forex-input"
              value={formData.profitAmount}
              onChange={(e) => handleInputChange('profitAmount', e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-foreground mb-2">Last Task Amount</label>
            <input
              type="number"
              placeholder="e.g., 566"
              className="forex-input"
              value={formData.lastTaskAmount}
              onChange={(e) => handleInputChange('lastTaskAmount', e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-foreground mb-2">Bonus Amount</label>
            <input
              type="number"
              placeholder="e.g., 15000"
              className="forex-input"
              value={formData.bonusAmount}
              onChange={(e) => handleInputChange('bonusAmount', e.target.value)}
            />
          </div>
          
          </div>
          
          <div className="forex-card-footer">
            <button
              onClick={validateAndProceed}
              className="btn-forex-primary w-full py-3 sm:py-4 text-base sm:text-lg"
            >
              Proceed to Withdrawal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};