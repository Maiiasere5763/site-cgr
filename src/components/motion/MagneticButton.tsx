"use client";

import { gsap } from "gsap";
import {
  type AnchorHTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
} from "react";

type MagneticLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  strength?: number;
};

export function MagneticLink({
  children,
  className = "",
  strength = 0.28,
  ...props
}: MagneticLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const link = linkRef.current;
    const inner = innerRef.current;
    if (!link || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = link.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      gsap.to(inner, {
        x: relX * strength,
        y: relY * strength,
        duration: 0.35,
        ease: "power3.out",
      });
    };

    const onLeave = () => {
      gsap.to(inner, {
        x: 0,
        y: 0,
        duration: 0.45,
        ease: "power3.out",
      });
    };

    link.addEventListener("mousemove", onMove);
    link.addEventListener("mouseleave", onLeave);
    return () => {
      link.removeEventListener("mousemove", onMove);
      link.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <a
      ref={linkRef}
      {...props}
      className={`inline-flex items-center justify-center ${className}`}
    >
      <span
        ref={innerRef}
        className="inline-flex items-center gap-2 will-change-transform"
      >
        {children}
      </span>
    </a>
  );
}
