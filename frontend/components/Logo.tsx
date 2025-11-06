"use client";

interface LogoProps {
  href?: string;
}

export default function Logo({ href = "#about" }: LogoProps) {
  return (
    <div className="shrink-0 ml-3">
      <a
        href={href}
        className="font-[family-name:var(--font-major-mono-display)] text-xl sm:text-2xl tracking-tight hover:opacity-70 transition-opacity duration-200 block"
      >
        67Labs
      </a>
    </div>
  );
}

