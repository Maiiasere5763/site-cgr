import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  descriptionClassName?: string;
}

/**
 * Cabeçalho padrão das seções para manter ritmo visual, escala fluida de h2
 * e medida de leitura consistentes em toda a página.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
  descriptionClassName = "mt-5 max-w-[65ch] text-base leading-relaxed text-[#4B5563] dark:text-[#8F98A3]",
}: SectionHeaderProps) {
  return (
    <div className={`w-full ${className}`.trim()}>
      <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#B97A14] dark:text-[#E5A93C]">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-balance">
        {title}
      </h2>
      {description && <div className={descriptionClassName}>{description}</div>}
    </div>
  );
}
