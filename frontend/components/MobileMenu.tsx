"use client";

import { ReactNode } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  children: ReactNode;
}

export default function MobileMenu({ isOpen, children }: MobileMenuProps) {
  return (
    <div 
      className={`
        fixed inset-0 z-40 bg-background transition-transform duration-300 lg:hidden
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}
    >
      <div className="flex flex-col h-full pt-24 pb-8 px-6">
        {children}
      </div>
    </div>
  );
}

