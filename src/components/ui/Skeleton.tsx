"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-testid="ui-skeleton"
      className={`cgr-skeleton rounded-xl ${className}`}
    />
  );
}

export function SectionSkeleton({ title }: { title?: string }) {
  return (
    <section
      aria-busy="true"
      aria-label={title ? `Carregando ${title}` : "Carregando seção"}
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="mb-8 space-y-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-2/3 max-w-md" />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    </section>
  );
}

type ProgressiveImageProps = Omit<ImageProps, "onLoad"> & {
  wrapperClassName?: string;
};

export function ProgressiveImage({
  wrapperClassName = "",
  className = "",
  alt,
  priority,
  ...props
}: ProgressiveImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-cgr-slate/40 ${wrapperClassName}`}
    >
      {!loaded && (
        <Skeleton className="absolute inset-0 h-full w-full rounded-none z-10" />
      )}
      <Image
        {...props}
        alt={alt}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        onLoad={() => setLoaded(true)}
        className={`transition-all duration-700 ease-out ${
          loaded
            ? "opacity-100 scale-100 blur-0"
            : "opacity-0 scale-[1.03] blur-sm"
        } ${className}`}
      />
    </div>
  );
}
