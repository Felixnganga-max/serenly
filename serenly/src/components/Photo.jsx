import React, { useState } from "react";

// Image with a plain fallback panel so a missing file never shows a broken icon.
export default function Photo({ src, alt, className = "", label = "Photo" }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`sf-ph ${className}`} role="img" aria-label={alt}>
        {label}
      </div>
    );
  }
  return (
    <img src={src} alt={alt} loading="lazy" className={className} onError={() => setFailed(true)} />
  );
}