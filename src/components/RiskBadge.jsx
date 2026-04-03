import React from 'react';

const riskConfig = {
  LOW: {
    label: 'LOW RISK',
    icon: '🟢',
    bg: 'bg-green-500/10',
    border: 'border-green-500/40',
    text: 'text-green-400',
    dot: 'bg-green-400',
  },
  MODERATE: {
    label: 'MODERATE RISK',
    icon: '🟡',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/40',
    text: 'text-yellow-400',
    dot: 'bg-yellow-400',
  },
  HIGH: {
    label: 'HIGH RISK',
    icon: '🟠',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/40',
    text: 'text-orange-400',
    dot: 'bg-orange-400',
  },
  'VERY HIGH': {
    label: 'VERY HIGH RISK',
    icon: '🔴',
    bg: 'bg-red-500/10',
    border: 'border-red-500/40',
    text: 'text-red-400',
    dot: 'bg-red-400',
  },
};

const RiskBadge = ({ riskLevel, size = 'md' }) => {
  const config = riskConfig[riskLevel] || riskConfig['LOW'];
  const sizeClasses = size === 'lg'
    ? 'px-5 py-2.5 text-sm font-bold'
    : 'px-3 py-1.5 text-xs font-semibold';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border ${config.bg} ${config.border} ${config.text} ${sizeClasses}`}
    >
      <span className={`w-2 h-2 rounded-full ${config.dot}`}></span>
      {config.label}
    </span>
  );
};

export default RiskBadge;
