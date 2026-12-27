import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { getImageSrc } from '../utils/heritage';

interface ResilientImageProps {
  file: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync';
  priority?: boolean;
}

export function ResilientImage({
  file,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  priority = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0e1a2b] via-[#0a1220] to-[#1a1712] text-[#e6d5b8]/70 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 opacity-60" aria-hidden="true" />
        <span className="max-w-[75%] text-center text-xs leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={getImageSrc(file)}
      alt={alt}
      loading={priority ? 'eager' : loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
