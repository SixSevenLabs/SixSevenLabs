"use client";

interface NavItem {
  label: string;
  href: string;
}

interface NavProps {
  items: NavItem[];
  activeSection: string;
  onItemClick: (href: string, label: string) => void;
  variant?: "desktop" | "mobile";
}

export default function Nav({ items, activeSection, onItemClick, variant = "desktop" }: NavProps) {
  if (variant === "desktop") {
    return (
      <nav className="hidden md:flex flex-1 justify-center">
        <ul className="flex items-stretch bg-background-accent border-2 border-border">
          {items.map((item) => (
            <li key={item.label} className="flex">
              <a
                href={item.href}
                onClick={(e) => onItemClick(item.href, item.label)}
                className={`
                  flex items-center justify-center font-mono text-sm uppercase tracking-wide transition-all duration-150 border-r-2 border-border last:border-r-0 px-4 py-1.5
                  ${activeSection === item.label.toLowerCase()
                    ? "bg-foreground text-background"
                    : "hover:bg-foreground hover:text-background"
                  }
                `}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav className="flex-1">
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              onClick={() => onItemClick(item.href, item.label)}
              className="flex items-center justify-center border-2 border-border font-mono text-sm sm:text-base uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all duration-200 px-6 py-5 sm:py-6"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

