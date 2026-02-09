import React from 'react';
import { Battery, Signal, Bluetooth } from 'lucide-react';

export const StatusBar: React.FC = () => {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  return (
    <div className="status-bar">
      <div className="flex items-center space-x-1">
        <span className="font-medium">{currentTime}</span>
        <span className="text-xs bg-primary px-1 rounded text-primary-foreground">VoLTE</span>
      </div>
      <div className="flex items-center space-x-1">
        <Signal size={16} className="text-foreground" />
        <Bluetooth size={14} className="text-foreground" />
        <div className="flex items-center space-x-1">
          <Battery size={16} className="text-foreground" />
          <span className="text-xs">85%</span>
        </div>
      </div>
    </div>
  );
};