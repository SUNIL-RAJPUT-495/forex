import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface AccountSuspendedScreenProps {
  onRestart: () => void;
}

export const AccountSuspendedScreen: React.FC<AccountSuspendedScreenProps> = ({
  onRestart
}) => {
  return (
    <div className="min-h-screen bg-background text-foreground px-4 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-6 md:py-8 lg:py-12">
      <div className="max-w-4xl mx-auto">
        <div className="forex-card">
          <div className="forex-card-header text-center">
          <AlertTriangle size={80} className="text-danger-foreground mx-auto" />
          <h1 className="text-3xl font-bold text-danger-foreground mb-4">
            Account Suspended!
          </h1>
        </div>
        
        <div className="forex-card-body space-y-4">
          <div className="text-center">
            <p className="text-danger-foreground text-lg">
              Your session has expired due to inactivity.
            </p>
            <p className="text-danger-foreground mt-2">
              Please contact support to reactivate your account.
            </p>
          </div>
          
          <div className="space-y-2 text-danger-foreground/80">
            <p className="text-sm">Support Contact:</p>
            <p className="text-sm">Email: support@forexpro.com</p>
            <p className="text-sm">Phone: +91-1800-XXX-XXXX</p>
          </div>
        </div>
        
        <div className="forex-card-footer">
          <button
            onClick={onRestart}
            className="bg-danger-foreground text-danger px-8 py-3 rounded-2xl font-semibold hover:opacity-90 transition-opacity w-full"
          >
            Restart Application
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};