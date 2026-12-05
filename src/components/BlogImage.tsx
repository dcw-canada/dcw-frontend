"use client";

import { useState, useEffect } from "react";
import { normalizeBlogImageUrl } from "@/app/blog/data";

interface BlogImageProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
}

export default function BlogImage({
  src,
  fallbackSrc = "/images/about/warehouse-dock-floor.webp",
  alt,
  className = "",
}: BlogImageProps) {
  const normalizedPrimary = normalizeBlogImageUrl(src);
  const normalizedFallback = normalizeBlogImageUrl(fallbackSrc) || "/images/about/warehouse-dock-floor.webp";

  const [currentSrc, setCurrentSrc] = useState<string>(
    normalizedPrimary || normalizedFallback
  );
  const [failedCompletely, setFailedCompletely] = useState(false);

  useEffect(() => {
    setFailedCompletely(false);
    setCurrentSrc(normalizedPrimary || normalizedFallback);
  }, [normalizedPrimary, normalizedFallback]);

  const handleError = () => {
    if (currentSrc !== normalizedFallback && normalizedFallback) {
      setCurrentSrc(normalizedFallback);
    } else {
      setFailedCompletely(true);
    }
  };

  if (failedCompletely || !currentSrc) {
    return null;
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading="eager"
      decoding="async"
      onError={handleError}
    />
  );
}
