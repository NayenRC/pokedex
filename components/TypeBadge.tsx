import React from 'react';
import { TYPE_COLORS } from '../constants';

interface Props {
  type: string;
  size?: 'sm' | 'md';
}

export const TypeBadge: React.FC<Props> = ({ type, size = 'md' }) => {
  const colorClass = TYPE_COLORS[type] || 'bg-gray-400';
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  return (
    <span className={`${colorClass} ${sizeClass} text-white rounded-full font-medium capitalize shadow-sm`}>
      {type}
    </span>
  );
};