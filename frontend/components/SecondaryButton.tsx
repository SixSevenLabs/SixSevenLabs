"use client";

import { ReactNode } from "react";

interface SecondaryButtonProps {
  children: ReactNode;
  href: string;
}

export default function SecondaryButton({ children, href }: SecondaryButtonProps) {
  return (
    <a
      href={href}
      className="border-2 border-foreground bg-background text-foreground hover:bg-foreground hover:text-background transition-all duration-300 cursor-pointer select-none inline-block px-5 sm:px-6 md:px-7 lg:px-8 py-3 sm:py-3.5 md:py-4 font-mono text-xs sm:text-sm uppercase tracking-[0.2em] whitespace-nowrap"
    >
      {children}
    </a>
  );
}

