import React, { useState } from 'react';
import { SetupScreen } from '@/components/SetupScreen';
import { PaymentDetailsScreen } from '@/components/PaymentDetailsScreen';
import { LoadingModal } from '@/components/LoadingModal';
import { CriticalTaskScreen } from '@/components/CriticalTaskScreen';
import { PayoutVerificationScreen } from '@/components/PayoutVerificationScreen';
import { PaymentProcessingScreen } from '@/components/PaymentProcessingScreen';
import { SettlementFeeScreen } from '@/components/SettlementFeeScreen';
import { AccountSuspendedScreen } from '@/components/AccountSuspendedScreen';
import { useForexApp } from '@/hooks/useForexApp';

const Index = () => {
  const {
    appState,
    updateAppState,
    calculateTotal,
    calculateGrandTotal,
    startTimer,
    addUploadedFile,
    navigateToScreen
  } = useForexApp();

  const [showProcessingModal, setShowProcessingModal] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const handleSetupComplete = (data: {
    investorName: string;
    gstAmount: number;
    profitAmount: number;
    lastTaskAmount: number;
    bonusAmount: number;
    processingBonus: number;
    settlementFee: number;
  }) => {
    updateAppState({
      ...data,
      currentScreen: 'payment-details'
    });
  };

  const handlePaymentDetailsSubmit = (upiId: string) => {
    updateAppState({ upiId });
    setShowProcessingModal(true);
  };

  const handleProcessingComplete = () => {
    setShowProcessingModal(false);
    startTimer(1800); // 30 minutes
    navigateToScreen('critical-task');
  };

  const handleCriticalTaskContinue = () => {
    navigateToScreen('payout-verification');
  };

  const handleVerifyScreenshot = () => {
    setShowVerificationModal(true);
  };

  const handleVerificationComplete = () => {
    setShowVerificationModal(false);
    navigateToScreen('payment-processing');
  };

  const handlePaySettlement = () => {
    navigateToScreen('settlement-fee');
  };

  const handleTimerComplete = () => {
    navigateToScreen('account-suspended');
  };

  const handleRestart = () => {
    // Reset the entire app state
    updateAppState({
      investorName: '',
      gstAmount: 0,
      profitAmount: 0,
      lastTaskAmount: 0,
      bonusAmount: 0,
      processingBonus: 0,
      settlementFee: 0,
      upiId: '',
      currentScreen: 'setup',
      isLoading: false,
      uploadedFiles: [],
      timerSeconds: 1800,
      isTimerActive: false
    });
    setShowProcessingModal(false);
    setShowVerificationModal(false);
  };

  const handleClose = () => {
    // For demo purposes, just go back to setup
    navigateToScreen('setup');
  };

  // Render current screen based on app state
  switch (appState.currentScreen) {
    case 'setup':
      return <SetupScreen onComplete={handleSetupComplete} />;
    
    case 'payment-details':
      return (
        <>
          <PaymentDetailsScreen
            investorName={appState.investorName}
            gstAmount={appState.gstAmount}
            profitAmount={appState.profitAmount}
            lastTaskAmount={appState.lastTaskAmount}
            bonusAmount={appState.bonusAmount}
            totalAmount={calculateTotal()}
            onClose={handleClose}
            onSubmit={handlePaymentDetailsSubmit}
          />
          <LoadingModal
            isOpen={showProcessingModal}
            title="Processing Payment"
            amount={calculateTotal()}
            recipientName={appState.investorName}
            onComplete={handleProcessingComplete}
          />
        </>
      );
    
    case 'critical-task':
      return (
        <CriticalTaskScreen
          timerSeconds={appState.timerSeconds}
          onTimerComplete={handleTimerComplete}
          onContinue={handleCriticalTaskContinue}
        />
      );
    
    case 'payout-verification':
      return (
        <>
          <PayoutVerificationScreen
            investorName={appState.investorName}
            gstAmount={appState.gstAmount}
            profitAmount={appState.profitAmount}
            lastTaskAmount={appState.lastTaskAmount}
            bonusAmount={appState.bonusAmount}
            totalAmount={calculateTotal()}
            timerSeconds={appState.timerSeconds}
            onClose={handleClose}
            onTimerComplete={handleTimerComplete}
            onVerifyScreenshot={handleVerifyScreenshot}
          />
          <LoadingModal
            isOpen={showVerificationModal}
            title="Verifying Details..."
            amount={calculateTotal()}
            recipientName={appState.investorName}
            onComplete={handleVerificationComplete}
            duration={5000}
          />
        </>
      );
    
    case 'payment-processing':
      return (
        <PaymentProcessingScreen
          investorName={appState.investorName}
          totalAmount={calculateTotal()}
          timerSeconds={appState.timerSeconds}
          onClose={handleClose}
          onTimerComplete={handleTimerComplete}
          onPaySettlement={handlePaySettlement}
        />
      );
    
    case 'settlement-fee':
      return (
        <SettlementFeeScreen
          investorName={appState.investorName}
          gstAmount={appState.gstAmount}
          lastTaskAmount={appState.lastTaskAmount}
          profitAmount={appState.profitAmount}
          bonusAmount={appState.bonusAmount}
          processingBonus={appState.processingBonus}
          settlementFee={appState.settlementFee}
          grandTotal={calculateGrandTotal()}
        />
      );
    
    case 'account-suspended':
      return <AccountSuspendedScreen onRestart={handleRestart} />;
    
    default:
      return <SetupScreen onComplete={handleSetupComplete} />;
  }
};

export default Index;
