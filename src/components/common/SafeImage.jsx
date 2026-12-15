import React, { useState } from 'react';
import { FALLBACK_IMAGE } from '../../utils/formatters';

export default function SafeImage({ src, alt, className = '', priority = false, ...props }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMAGE);

  React.useEffect(() => {
    setImgSrc(src || FALLBACK_IMAGE);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) setImgSrc(FALLBACK_IMAGE);
      }}
      {...props}
    />
  );
}
