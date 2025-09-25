import React from 'react';

interface PillProps {
  children: React.ReactNode;
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'gray' | 'violet' | 'orange';
}

const colorClasses = {
  blue: 'bg-blue-100 text-blue-800',
  green: 'bg-green-100 text-green-800',
  red: 'bg-red-100 text-red-800',
  yellow: 'bg-yellow-100 text-yellow-800',
  gray: 'bg-slate-100 text-slate-800',
  violet: 'bg-violet-100 text-violet-800',
  orange: 'bg-orange-100 text-orange-800',
};

const Pill: React.FC<PillProps> = ({ children, color = 'gray' }) => {
  return (
    <span className={`px-2.5 py-0.5 text-sm font-medium rounded-full ${colorClasses[color]}`}>
      {children}
    </span>
  );
};

export default Pill;