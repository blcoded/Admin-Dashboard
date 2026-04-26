import React from 'react';
import { cn } from '../../lib/utils';

export function Badge({ children, variant = 'default', className, ...props }) {
  const variants = {
    default: "bg-border text-text",
    red: "bg-status-red/20 text-status-red border-status-red/30",
    amber: "bg-status-amber/20 text-status-amber border-status-amber/30",
    green: "bg-status-green/20 text-status-green border-status-green/30",
    blue: "bg-status-blue/20 text-status-blue border-status-blue/30",
    grey: "bg-status-grey/20 text-status-grey border-status-grey/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border border-transparent whitespace-nowrap",
        variants[variant] || variants.default,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
