import React, { useState } from 'react';
import { Activity } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F7FB] via-[#E7EEF7] to-[#FFF4EC] text-[#00285E] p-6 text-center ${className}`}
      >
        <Activity className="w-8 h-8 text-[#FF6B00] mb-2" strokeWidth={1.75} />
        {fallbackLabel && (
          <span className="text-xs font-medium text-[#00285E]/80 max-w-[200px]">
            {fallbackLabel}
          </span>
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
      loading="lazy"
    />
  );
};
