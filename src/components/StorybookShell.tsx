import React from 'react';

interface StorybookShellProps {
  children: React.ReactNode;
  className?: string;
}

export const StorybookShell: React.FC<StorybookShellProps> = ({ children, className = '' }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#7DD3FC] via-[#BAE6FD] to-[#86EFAC] dark:from-[#0E0922] dark:via-[#1C1238] dark:to-[#10261D] flex items-center justify-center sm:py-6 sm:px-4 transition-colors duration-200">
      <main
        className={`min-h-screen sm:min-h-[780px] sm:max-h-[860px] w-full max-w-md mx-auto relative overflow-hidden bg-gradient-to-b from-sky-top via-sky-bottom to-meadow-light flex flex-col justify-between px-4 py-5 sm:rounded-[36px] sm:border-4 sm:border-white/90 dark:sm:border-pink-border/70 sm:shadow-[0_24px_60px_rgba(38,24,28,0.28)] transition-colors duration-200 ${className}`}
      >
        {/* Ambient Light-Mode Sky: glowing sun & drifting fluffy clouds */}
        <div aria-hidden="true" className="dark:hidden pointer-events-none select-none z-0">
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-gold-bright/35 blur-md animate-float-slow" />
          <div className="absolute top-3 right-4 w-12 h-12 rounded-full bg-gold-bright/65 shadow-[0_0_24px_rgba(255,224,66,0.7)] animate-float-slow" />

          {/* Left drifting cloud */}
          <svg
            viewBox="0 0 120 50"
            className="absolute top-12 -left-4 w-28 opacity-65 animate-cloud-drift"
          >
            <g fill="#FFFFFF">
              <circle cx="30" cy="30" r="16" />
              <circle cx="52" cy="22" r="20" />
              <circle cx="76" cy="28" r="16" />
              <rect x="26" y="28" width="54" height="18" rx="9" />
            </g>
          </svg>

          {/* Right drifting cloud */}
          <svg
            viewBox="0 0 120 50"
            className="absolute top-28 -right-3 w-24 opacity-55 animate-cloud-drift-reverse"
          >
            <g fill="#FFFFFF">
              <circle cx="32" cy="30" r="14" />
              <circle cx="54" cy="23" r="18" />
              <circle cx="75" cy="29" r="14" />
              <rect x="28" y="28" width="50" height="16" rx="8" />
            </g>
          </svg>
        </div>

        {/* Ambient Dark-Mode Sky: crescent moon & twinkling stars */}
        <div aria-hidden="true" className="hidden dark:block pointer-events-none select-none z-0">
          <div className="absolute top-4 right-5 w-11 h-11 rounded-full bg-gold-bright/85 shadow-[0_0_22px_rgba(255,224,66,0.55)] animate-float-slow">
            <div className="absolute -top-1 -right-1 w-9 h-9 rounded-full bg-sky-top" />
          </div>
          <span className="absolute top-6 left-8 w-1.5 h-1.5 rounded-full bg-gold-bright/80 animate-twinkle" />
          <span
            className="absolute top-14 right-20 w-1 h-1 rounded-full bg-white/80 animate-twinkle"
            style={{ animationDelay: '0.5s' }}
          />
          <span
            className="absolute top-24 left-1/4 w-1.5 h-1.5 rounded-full bg-gold-bright/70 animate-twinkle"
            style={{ animationDelay: '1.1s' }}
          />
          <span
            className="absolute top-20 right-1/3 w-1.5 h-1.5 rounded-full bg-white/70 animate-twinkle"
            style={{ animationDelay: '0.8s' }}
          />
          <span
            className="absolute top-36 left-10 w-1 h-1 rounded-full bg-white/65 animate-twinkle"
            style={{ animationDelay: '1.5s' }}
          />
          <span
            className="absolute top-40 right-8 w-1.5 h-1.5 rounded-full bg-gold-bright/75 animate-twinkle"
            style={{ animationDelay: '0.3s' }}
          />
        </div>

        {/* Soft rolling meadow hills silhouette along bottom edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 90"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-20 pointer-events-none z-0 opacity-45 dark:opacity-35"
        >
          <path
            d="M0 45 Q 90 12 200 42 T 400 32 L 400 90 L 0 90 Z"
            fill="var(--color-meadow-dark)"
          />
          <path
            d="M0 62 Q 130 34 250 62 T 400 50 L 400 90 L 0 90 Z"
            fill="var(--color-meadow-light)"
          />
        </svg>

        {children}
      </main>
    </div>
  );
};
