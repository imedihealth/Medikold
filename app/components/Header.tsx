"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

interface HeaderProps {
  variant?: "transparent" | "solid";
}

interface MenuChild {
  label: string;
  href: string;
}

interface MenuItem {
  label: string;
  href?: string;
  key: string;
  children?: MenuChild[];
}

const desktopMenu: MenuItem[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "About Medikold", href: "/about", key: "about" },
  {
    label: "Services",
    href: "/service",
    key: "services",
    children: [
      { label: "Home Nursing Care", href: "/homecare" },
      { label: "Doctor at Home", href: "/doctor" },
      { label: "ECG & Clinical Care", href: "/service/ecg-at-home" },
      { label: "Medical Equipment", href: "/medical-equipment" },
      { label: "Pharmacy", href: "/pharmacy" },
    ],
  },
  {
    label: "Shop & Labs",
    href: "/pharmacy",
    key: "commerce",
    children: [
      { label: "Pharmacy", href: "/pharmacy" },
      { label: "Products", href: "/product" },
      { label: "Cart", href: "/cart" },
      { label: "Checkout", href: "/checkout" },
    ],
  },
  {
    label: "Resources",
    href: "/blog",
    key: "resources",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Know More", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  { label: "Equipment", href: "/equipment", key: "equipment" },
  { label: "Contact", href: "/contact", key: "contact" },
];

const startsWithRoute = (pathname: string, href: string) => {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
};

export default function Header({ variant = "solid" }: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("mobile-menu-open", isMobileMenuOpen);

    return () => {
      document.body.classList.remove("mobile-menu-open");
    };
  }, [isMobileMenuOpen]);

  const wrapperClass = useMemo(() => {
    if (variant === "transparent") {
      return isScrolled
        ? "fixed top-0 left-0 bg-white/95 backdrop-blur-md shadow-[0_10px_30px_rgba(16,24,40,0.1)]"
        : "absolute top-0 left-0 bg-transparent";
    }

    return isScrolled
      ? "sticky top-0 bg-white/98 backdrop-blur-md shadow-[0_10px_24px_rgba(16,24,40,0.08)]"
      : "sticky top-0 bg-white border-b border-gray-100";
  }, [isScrolled, variant]);

  const isMenuItemActive = (item: MenuItem) => {
    if (item.href) {
      return startsWithRoute(pathname, item.href);
    }

    return item.children?.some((child) => startsWithRoute(pathname, child.href)) ?? false;
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="relative z-[999]">
      <div id="header-sticky" className={`w-full transition-all duration-300 ${wrapperClass}`}>
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between py-4 lg:py-0">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center gap-3 group flex-shrink-0" style={{ textDecoration: 'none' }}>
                {/* Logo Image Container */}
                <div className="relative w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <img 
                    src="/medikold-2.png" 
                    alt="Medikold Logo" 
                    className="w-full h-full object-contain"
                  />
                </div>
                {/* Brand Name */}
                <span className="text-[24px] font-bold tracking-tight text-[#0F172A] font-sans">
                  Medi<span className="text-[#4B55FB]">kold</span>
                </span>
              </Link>
            </div>

            <div className="hidden flex-grow lg:block">
              <nav className="flex h-[72px] items-center justify-center gap-8" aria-label="Main">
                {desktopMenu.map((item) => {
                  const active = isMenuItemActive(item);

                  if (!item.children?.length) {
                    return (
                      <div key={item.key} className="h-full">
                        <Link
                          href={item.href ?? "/"}
                          className={`relative inline-flex h-full items-center gap-4 font-semibold transition-colors ${active
                            ? "text-theme-primary"
                            : "text-common-heading hover:text-theme-secondary"
                            }`}
                        >
                          {item.label}
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <div key={item.key} className="group relative flex h-full items-center">
                      <Link
                        href={item.href ?? item.children[0].href}
                        className={`inline-flex items-center gap-1 text-base font-semibold transition-colors ${active
                          ? "text-theme-primary"
                          : "text-common-heading group-hover:text-theme-secondary"
                          }`}
                      >
                        {item.label}
                        <i className="fa-regular fa-angle-down text-sm" aria-hidden="true"></i>
                      </Link>
                      <ul className="invisible absolute left-0 top-[72px] z-50 flex w-[230px] translate-y-3 flex-col border-t-4 border-theme-secondary bg-white py-2 opacity-0 shadow-xl transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className={`block px-6 py-2.5 transition-all ${startsWithRoute(pathname, child.href)
                                ? "translate-x-1 text-theme-primary"
                                : "text-text-body hover:translate-x-1 hover:text-theme-secondary"
                                }`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-5">
              <div className="hidden items-center gap-3 xl:flex">
                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-theme-secondary/10 text-theme-secondary">
                  <img src="/assets/imgs/svg/phone-call.svg" alt="Phone" className="w-5" />
                </div>
                <a
                  href="tel:+919116146665"
                  className="text-base font-bold text-common-heading transition-colors hover:text-theme-secondary"
                >
                  +91 91161 46665
                </a>
              </div>

              {variant === "transparent" && (
                <div className="hidden xl:block">
                  <Link href="/about" className="fill-btn">
                    <span className="fill-btn-inner">
                      <span className="fill-btn-normal">Enquire Now</span>
                      <span className="fill-btn-hover">Enquire Now</span>
                    </span>
                  </Link>
                </div>
              )}

              <div className="flex items-center gap-4">
                <button
                  className="search-toggle-open text-common-heading transition-colors hover:text-theme-secondary"
                  type="button"
                  aria-label="Open search"
                >
                  <i className="fa-regular fa-search text-xl" aria-hidden="true"></i>
                </button>
                <div className="h-[30px] w-[1px] bg-gray-200"></div>
                <button
                  className="sidebar__toggle text-common-heading transition-colors hover:text-theme-secondary"
                  type="button"
                  aria-label="Open menu panel"
                >
                  <span className="flex w-6 flex-col gap-[5px]">
                    <span className="block h-[2px] w-full bg-current"></span>
                    <span className="block h-[2px] w-3/4 bg-current"></span>
                    <span className="block h-[2px] w-full bg-current"></span>
                  </span>
                </button>
              </div>

              <button
                className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded border border-gray-200 text-common-heading lg:hidden"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                type="button"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-main-menu"
                aria-label="Toggle mobile menu"
              >
                <span
                  className={`block h-[2px] w-6 bg-current transition-all ${isMobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                    }`}
                ></span>
                <span
                  className={`block h-[2px] w-6 bg-current transition-all ${isMobileMenuOpen ? "opacity-0" : ""
                    }`}
                ></span>
                <span
                  className={`block h-[2px] w-6 bg-current transition-all ${isMobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                    }`}
                ></span>
              </button>
            </div>
          </div>
        </div>

        <div
          id="mobile-main-menu"
          className={`w-full overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 lg:hidden ${isMobileMenuOpen ? "max-h-[520px]" : "max-h-0"
            }`}
        >
          <nav className="flex flex-col px-4 py-2" aria-label="Mobile">
            {desktopMenu.map((item) => {
              const active = isMenuItemActive(item);

              if (!item.children?.length) {
                return (
                  <Link
                    key={item.key}
                    href={item.href ?? "/"}
                    onClick={closeMobileMenu}
                    className={`border-b border-gray-100 py-3 font-medium transition-colors ${active ? "text-theme-primary" : "hover:text-theme-secondary"
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.key;

              return (
                <div key={item.key} className="flex flex-col">
                  <button
                    type="button"
                    className={`flex items-center justify-between border-b border-gray-100 py-3 text-left font-medium transition-colors ${active ? "text-theme-primary" : "hover:text-theme-secondary"
                      }`}
                    onClick={() => setOpenDropdown((prev) => (prev === item.key ? null : item.key))}
                    aria-expanded={isOpen}
                  >
                    <span>{item.label}</span>
                    <i
                      className={`fa-regular fa-angle-down transition-transform ${isOpen ? "rotate-180" : ""
                        }`}
                      aria-hidden="true"
                    ></i>
                  </button>
                  <div
                    className={`overflow-hidden bg-gray-50 pl-4 transition-all duration-300 ${isOpen ? "max-h-48 py-2" : "max-h-0"
                      }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={closeMobileMenu}
                        className={`block py-2 text-sm transition-colors ${startsWithRoute(pathname, child.href)
                          ? "text-theme-primary"
                          : "hover:text-theme-secondary"
                          }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
