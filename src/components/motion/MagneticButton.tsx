"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

type MagneticLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  strength?: number;
};

export function MagneticLink({
  children,
  className = "",
  strength: _strength,
  ...props
}: MagneticLinkProps) {
  return (
    <a
      {...props}
      className={`inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 ${className}`}
    >
      <span className="inline-flex items-center gap-2">{children}</span>
    </a>
  );
}
