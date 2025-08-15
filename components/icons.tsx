import React from 'react';

type IconProps = {
  className?: string;
};

export const HomeIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

export const CalendarIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect>
    <line x1="16" x2="16" y1="2" y2="6"></line>
    <line x1="8" x2="8" y1="2" y2="6"></line>
    <line x1="3" x2="21" y1="10" y2="10"></line>
  </svg>
);

export const BookOpenIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>
);

export const MessageCircleIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"></path>
  </svg>
);

export const FileTextIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path></svg>
);

export const TargetIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
);

export const TrendingUpIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
);

export const ProfessorIcon = ({ className = 'w-10 h-10' }: IconProps) => (
    <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" className={className}>
        <g fill="none" strokeMiterlimit="10" strokeWidth="12" transform="translate(1.414 1.414) scale(2.81)">
            <path d="M78.18 36.24a35.18 35.18 0 11-66.36 0" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M45 45.74V22.28h33.18v23.46" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M45 45.74V22.28H11.82v23.46" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M49.27 45.74A4.27 4.27 0 0145 41.46V22.28h8.54v19.18a4.27 4.27 0 01-4.27 4.28z" fill="#4CC9F0" stroke="#4CC9F0"/>
            <path d="M40.73 45.74A4.27 4.27 0 0045 41.46V22.28h-8.54v19.18a4.27 4.27 0 004.27 4.28z" fill="#F72585" stroke="#F72585"/>
            <path d="M45 80.91V45.74" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M23.64 45.74h-6.37a5.45 5.45 0 01-5.45-5.45v-1.82h17.27v1.82a5.45 5.45 0 01-5.45 5.45z" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M78.18 45.74h-6.36a5.45 5.45 0 01-5.46-5.45v-1.82h17.27v1.82a5.45 5.45 0 01-5.45 5.45z" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M45 13.52a26.6 26.6 0 0126.59 26.59" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M18.41 40.11A26.6 26.6 0 0145 13.52" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <g stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M25.45 61.16a7.27 7.27 0 01-7.27-7.27v-8.15h14.54v8.15a7.27 7.27 0 01-7.27 7.27z"/>
                <path d="M76.36 61.16a7.27 7.27 0 01-7.27-7.27v-8.15h14.55v8.15a7.27 7.27 0 01-7.28 7.27z"/>
            </g>
            <path d="M45 54.79a20.24 20.24 0 01-20.24-20.24" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M65.24 34.55A20.24 20.24 0 0145 54.79" stroke="#E6EDF3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="45" cy="9.1" r="4.55" fill="#F72585" stroke="#F72585"/>
            <path d="M45 59.33a4.55 4.55 0 010 9.09h-4.55V59.33H45z" fill="#4CC9F0" stroke="#4CC9F0"/>
            <path d="M45 59.33a4.55 4.55 0 000 9.09h4.55V59.33H45z" fill="#F72585" stroke="#F72585"/>
        </g>
    </svg>
);


export const LightbulbIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5C17.7 10.2 18 9 18 8c0-2.2-1.8-4-4-4-1.9 0-3.5 1.3-3.9 3.1" />
    <path d="M9 14c-.2-1-.7-1.7-1.5-2.5C6.3 10.2 6 9 6 8c0-2.2 1.8-4 4-4 .9 0 1.8.4 2.4 1" />
    <path d="M12 21v-2" />
    <path d="M9 18h6" />
    <path d="M10 21h4" />
  </svg>
);

export const MenuIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="4" x2="20" y1="12" y2="12"></line>
    <line x1="4" x2="20" y1="6" y2="6"></line>
    <line x1="4" x2="20" y1="18" y2="18"></line>
  </svg>
);

export const XIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 6 6 18"></path>
    <path d="m6 6 12 12"></path>
  </svg>
);

export const CheckSquareIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><path d="m9 12 2 2 4-4"></path></svg>
);

export const ClipboardCheckIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="m9 14 2 2 4-4" />
  </svg>
);

export const LogoutIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
        <polyline points="16 17 21 12 16 7"></polyline>
        <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
);

export const BrainCircuitIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 5a3 3 0 1 0-5.993.134" />
    <path d="M12 5a3 3 0 1 1 5.993.134" />
    <path d="M15 14a3 3 0 1 0-5.993.134" />
    <path d="M15 14a3 3 0 1 1 5.993.134" />
    <path d="M9 14a3 3 0 1 0-5.993.134" />
    <path d="M9 14a3 3 0 1 1 5.993.134" />
    <path d="M6.007 8.134A3 3 0 1 0 9 5" />
    <path d="M18.007 8.134A3 3 0 1 0 21 5" />
    <path d="M12 19a3 3 0 1 0-5.993.134" />
    <path d="M12 19a3 3 0 1 1 5.993.134" />
    <path d="M6.007 16.134A3 3 0 1 0 9 14" />
    <path d="M18.007 16.134A3 3 0 1 0 21 14" />
    <path d="M12 12a3 3 0 1 0-5.993.134" />
    <path d="M12 12a3 3 0 1 1 5.993.134" />
    <path d="m14.03 6.5-1 .5" />
    <path d="m11.03 6.5-1 .5" />
    <path d="m14.03 14.5-1 .5" />
    <path d="m11.03 14.5-1 .5" />
    <path d="m7.03 9.5-1 .5" />
    <path d="m17.03 9.5-1 .5" />
    <path d="m7.03 17.5-1 .5" />
    <path d="m17.03 17.5-1 .5" />
  </svg>
);