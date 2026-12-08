import React, { useState } from 'react';

interface StoryImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackEmoji?: string;
  fallbackLabel?: string;
  fallbackBg?: string;
}

export const StoryImage: React.FC<StoryImageProps> = ({
  src,
  alt,
  className = '',
  fallbackEmoji = '✨',
  fallbackLabel,
  fallbackBg = 'from-pink-100 to-amber-100',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br ${fallbackBg} flex flex-col items-center justify-center gap-2 p-4 text-center ${className}`}
      >
        <span className="text-5xl leading-none select-none" aria-hidden="true">
          {fallbackEmoji}
        </span>
        {fallbackLabel && (
          <span className="font-title text-sm text-light-on-surface-variant">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
