"use client";

import { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  href: string;
}

export default function PrimaryButton({ children, href }: PrimaryButtonProps) {
  return (
    <a
      href={href}
      className="relative overflow-hidden border-2 border-foreground bg-foreground text-background hover:text-foreground transition-all duration-300 cursor-pointer select-none inline-block group px-5 sm:px-6 md:px-7 lg:px-8 py-3 sm:py-3.5 md:py-4"
    >
      <div className="absolute inset-0 bg-background -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
      <span className="relative z-10 font-mono text-xs sm:text-sm uppercase tracking-[0.2em] whitespace-nowrap">
        {children}
      </span>
    </a>
  );
}

