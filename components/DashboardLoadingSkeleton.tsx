import React from 'react';
import { Card } from './ui/Card';

export const DashboardLoadingSkeleton = () => (
  <Card>
    <div className="animate-pulse-subtle">
      <div className="h-7 bg-brand-gray rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-brand-gray rounded w-full mb-6"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="h-5 bg-brand-gray rounded w-1/3 mb-3"></div>
          <div className="space-y-2">
            <div className="h-4 bg-brand-gray rounded"></div>
            <div className="h-4 bg-brand-gray rounded w-5/6"></div>
          </div>
        </div>
        <div>
          <div className="h-5 bg-brand-gray rounded w-1/3 mb-3"></div>
          <div className="space-y-2">
            <div className="h-4 bg-brand-gray rounded"></div>
            <div className="h-4 bg-brand-gray rounded w-5/6"></div>
          </div>
        </div>
      </div>
       <div className="mt-6">
          <div className="h-5 bg-brand-gray rounded w-1/3 mb-3"></div>
          <div className="space-y-2">
            <div className="h-4 bg-brand-gray rounded"></div>
            <div className="h-4 bg-brand-gray rounded w-5/6"></div>
             <div className="h-4 bg-brand-gray rounded w-4/6"></div>
          </div>
        </div>
    </div>
  </Card>
);