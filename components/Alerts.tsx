import React from 'react';
import { Alert } from '../types';
import { AlertCircle, Info, ShieldAlert } from 'lucide-react';

interface AlertsProps {
  alerts: Alert[];
}

const AlertIcon = ({ type }: { type: Alert['type'] }) => {
  const baseClasses = "w-5 h-5 mr-3 flex-shrink-0";
  if (type === 'critical') {
    return <ShieldAlert className={`${baseClasses} text-red-500`} />;
  }
  if (type === 'warning') {
    return <AlertCircle className={`${baseClasses} text-amber-500`} />;
  }
  return <Info className={`${baseClasses} text-blue-500`} />;
};

const Alerts: React.FC<AlertsProps> = ({ alerts }) => {
  const alertStyles = {
    critical: 'bg-red-50 border-red-200',
    warning: 'bg-amber-50 border-amber-200',
    info: 'bg-blue-50 border-blue-200',
  };

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div key={alert.id} className={`flex p-3 rounded-lg border ${alertStyles[alert.type]}`}>
          <AlertIcon type={alert.type} />
          <div>
            <h4 className="font-semibold text-gray-800">{alert.title}</h4>
            <p className="text-sm text-gray-600">{alert.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

// Dummy lucide-react icons
const createIcon = (name: string) => ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {name === 'AlertCircle' && <><circle cx="12" cy="12" r="10" /><path d="M12 8v4" /><path d="M12 16h.01" /></>}
    {name === 'Info' && <><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></>}
    {name === 'ShieldAlert' && <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="M12 8v4" /><path d="M12 16h.01" /></>}
  </svg>
);

const AlertCircle = createIcon('AlertCircle');
const Info = createIcon('Info');
const ShieldAlert = createIcon('ShieldAlert');

export default Alerts;
