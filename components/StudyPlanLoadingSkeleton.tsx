import React from 'react';
import { Card } from './ui/Card';

const SkeletonDay = () => (
    <Card className="border-l-4 border-brand-gray">
        <div className="h-6 bg-brand-gray rounded w-1/4 mb-4"></div>
        <div className="divide-y divide-brand-gray">
            {[...Array(2)].map((_, i) => (
                <div key={i} className="py-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                    <div className="col-span-1 space-y-2">
                        <div className="h-4 bg-brand-gray rounded w-3/4"></div>
                        <div className="h-3 bg-brand-gray rounded w-1/2"></div>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                         <div className="h-4 bg-brand-gray rounded"></div>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

export const StudyPlanLoadingSkeleton = () => (
  <div className="space-y-6 animate-pulse-subtle">
      <SkeletonDay />
      <SkeletonDay />
  </div>
);