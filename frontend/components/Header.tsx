"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import Nav from "./Nav";
import MobileMenu from "./MobileMenu";
import MobileMenuButton from "./MobileMenuButton";
import PrimaryButton from "./PrimaryButton";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#services" },
  { label: "Products", href: "#work" },
  { label: "Contact", href: "#contact" }
];

export default function Header() {
  const [activeSection, setActiveSection] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string, label: string) => {
    setActiveSection(label.toLowerCase());
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b-2 border-border select-none">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 transition-all duration-500 ease-out">
          <div className="max-w-7xl mx-auto py-2 flex items-center justify-between">
            <Logo />

            <Nav 
              items={navItems}
              activeSection={activeSection}
              onItemClick={handleNavClick}
              variant="desktop"
            />

            <div className="hidden md:flex items-center gap-7 text-sm shrink-0">
              <a
                href="#docs" 
                className="font-mono text-sm uppercase tracking-wide hover:opacity-80 transition-opacity duration-150"
              >
                Docs
              </a>
              <a
                href="/login"
                className="relative overflow-hidden border-2 border-foreground bg-foreground text-background hover:text-foreground transition-all duration-200 cursor-pointer select-none flex items-center justify-center group px-4 py-1.5"
              >
                <div className="absolute inset-0 bg-background -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 font-mono text-sm font-medium uppercase tracking-wide whitespace-nowrap">Get Started</span>
              </a>
            </div>

            <MobileMenuButton 
              isOpen={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            />
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileMenuOpen}>
        <Nav 
          items={navItems}
          activeSection={activeSection}
          onItemClick={handleNavClick}
          variant="mobile"
        />

        <div className="flex flex-col gap-4 pt-8 border-t-2 border-border mt-4">
          <a 
            href="#docs"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center border-2 border-border font-mono text-sm sm:text-base uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all duration-200 px-6 py-5 sm:py-6"
          >
            Docs
          </a>
          <PrimaryButton href="/login">
            Get Started
          </PrimaryButton>
        </div>
      </MobileMenu>
    </>
  );
}

