import { useState } from 'react';

interface AvatarImgProps {
  src: string;
  alt: string;
  initials?: string;
  className?: string;
}

export function AvatarImg({ src, alt, initials = 'ع‌م', className = 'w-9 h-9 rounded-full object-cover border border-border' }: AvatarImgProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-label={alt}
        className={`${className} bg-primary-soft text-on-primary-soft flex items-center justify-center font-headline text-xs font-bold shrink-0`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} shrink-0`}
    />
  );
}
