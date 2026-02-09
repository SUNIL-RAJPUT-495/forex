import { useState } from 'react';

export interface InvestmentData {
  investorName: string;
  gstAmount: number;
  profitAmount: number;
  lastTaskAmount: number;
  bonusAmount: number;
  processingBonus: number;
  settlementFee: number;
}

export interface AppState extends InvestmentData {
  upiId: string;
  currentScreen: string;
  isLoading: boolean;
  uploadedFiles: string[];
  timerSeconds: number;
  isTimerActive: boolean;
}

export const useForexApp = () => {
  const [appState, setAppState] = useState<AppState>({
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
    timerSeconds: 1800, // 30 minutes
    isTimerActive: false
  });

  const updateAppState = (updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  };

  const calculateTotal = () => {
    return appState.gstAmount + appState.profitAmount + appState.lastTaskAmount + appState.bonusAmount;
  };

  const calculateGrandTotal = () => {
    return appState.gstAmount + appState.profitAmount + appState.bonusAmount + appState.lastTaskAmount + 
           appState.processingBonus + appState.settlementFee;
  };

  const startTimer = (seconds: number = 1800) => {
    setAppState(prev => ({
      ...prev,
      timerSeconds: seconds,
      isTimerActive: true
    }));
  };

  const stopTimer = () => {
    setAppState(prev => ({
      ...prev,
      isTimerActive: false
    }));
  };

  const addUploadedFile = (fileName: string) => {
    setAppState(prev => ({
      ...prev,
      uploadedFiles: [...prev.uploadedFiles, fileName]
    }));
  };

  const navigateToScreen = (screen: string) => {
    setAppState(prev => ({
      ...prev,
      currentScreen: screen
    }));
  };

  return {
    appState,
    updateAppState,
    calculateTotal,
    calculateGrandTotal,
    startTimer,
    stopTimer,
    addUploadedFile,
    navigateToScreen
  };
};