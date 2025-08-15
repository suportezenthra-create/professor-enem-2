import React from 'react';
import { useAppContext } from '../hooks/useAppContext';

export default function XPDisplay() {
  const { userProfile } = useAppContext();
  const { level, xp, xpToNextLevel } = userProfile;

  const progressPercentage = xpToNextLevel > 0 ? (xp / xpToNextLevel) * 100 : 0;

  return (
    <div className="flex items-center gap-3 w-40 md:w-56">
      <div className="text-center">
        <span className="font-bold text-sm text-brand-accent-secondary">NÍVEL</span>
        <p className="font-bold text-xl text-white">{level}</p>
      </div>
      <div className="flex-1">
        <div className="w-full bg-brand-primary rounded-full h-2.5 border border-brand-gray">
          <div
            className="bg-brand-accent h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-center text-brand-light mt-1">
          {xp} / {xpToNextLevel} XP
        </p>
      </div>
    </div>
  );
}