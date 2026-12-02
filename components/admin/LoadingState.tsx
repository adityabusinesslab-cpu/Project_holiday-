'use client';

import React from 'react';

export const LoadingSkeleton: React.FC<{ className?: string }> = ({ className = 'h-12 w-full' }) => {
  return <div className={`bg-slate-100 animate-pulse rounded-lg ${className}`} />;
};

export const CardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200/80 space-y-3">
      <div className="flex justify-between items-center">
        <LoadingSkeleton className="h-3 w-24" />
        <LoadingSkeleton className="h-8 w-8 rounded-lg" />
      </div>
      <LoadingSkeleton className="h-7 w-16" />
      <LoadingSkeleton className="h-3 w-32" />
    </div>
  );
};
