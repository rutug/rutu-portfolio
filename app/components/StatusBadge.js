import React from 'react';

const STATUS = {
  production: { label: 'In production', dot: 'bg-emerald-400', text: 'text-emerald-200 border-emerald-400/40' },
  research: { label: 'Research', dot: 'bg-sky-400', text: 'text-sky-200 border-sky-400/40' },
  progress: { label: 'In progress', dot: 'bg-amber-400', text: 'text-amber-200 border-amber-400/40' },
};

const StatusBadge = ({ status, className = '' }) => {
  const style = STATUS[status];
  if (!style) return null;

  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-black/75 px-2.5 py-1 text-xs font-medium ${style.text} ${className}`}>
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  );
};

export default StatusBadge;
