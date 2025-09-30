import React from 'react';

interface DashboardCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, icon, children, className = '' }) => {
  return (
    <div className={`bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
        <div className="text-emerald-600">{icon}</div>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default DashboardCard;
