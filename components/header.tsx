"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight, ChevronDown, Phone, Mail, ArrowRight } from "lucide-react";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { STATIC_CATEGORIES } from "@/lib/categories";
import { SITE_INFO } from "@/lib/site";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(window.scrollY / totalHeight);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMenuOpen]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Products",
      dropdownId: "products",
      categories: STATIC_CATEGORIES,
    },
    { label: "Services", href: "/services" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[100]">
      <nav
        className={`max-w-full mx-auto px-6 lg:px-12 transition-all duration-500 relative overflow-visible py-3.5 md:py-4 ${
          isScrolled
            ? "bg-primary shadow-md border-b border-white/10"
            : isHome
              ? "bg-transparent border-b border-white/0"
              : "bg-primary shadow-md border-b border-white/10"
        }`}
      >
        <div
          className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent transition-all duration-500 ${
            isScrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Scroll Progress Bar */}
        <m.div
          className="absolute bottom-0 left-0 right-0 h-[3px] origin-left z-[110] bg-accent-blue shadow-[0_0_10px_rgba(91,155,213,0.5)]"
          style={{ scaleX: scrollProgress }}
        />

        <div className="flex items-center justify-between gap-4 h-[60px] relative z-10">
          {/* Logo */}
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              className="relative h-12 w-44 sm:w-52 md:w-64 lg:w-72 transition-transform hover:scale-105 duration-300"
            >
              <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[240px] h-[105px] sm:w-[290px] sm:h-[125px] md:w-[340px] md:h-[145px] mt-1 pointer-events-none">
                <Image
                  src="/logo.webp"
                  alt="Delta Impex Logo"
                  fill
                  className={`object-contain object-left transition-all duration-500 brightness-0 invert ${
                    !isScrolled && isHome ? "drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]" : ""
                  }`}
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-9">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const linkClasses = `text-[10px] font-black uppercase tracking-[0.25em] transition-all group relative whitespace-nowrap ${
                isActive ? "text-white" : "text-white/85 hover:text-white"
              } ${!isScrolled && isHome ? "drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]" : ""}`;

              if (link.dropdownId) {
                return (
                  <div
                    key={link.dropdownId}
                    onMouseEnter={() => setActiveDropdown(link.dropdownId!)}
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="relative group"
                  >
                    <Link href="/products" className={linkClasses}>
                      <span className="flex items-center gap-1.5">
                        {link.label}
                        <ChevronDown
                          size={12}
                          className={`transition-transform duration-300 ${
                            activeDropdown === link.dropdownId ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                      <span className="absolute -bottom-2 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full bg-white" />
                    </Link>

                    <AnimatePresence>
                      {activeDropdown === link.dropdownId && (
                        <m.div
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.96 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute top-full left-1/2 -translate-x-1/2 z-[70] w-[480px]"
                        >
                          <div className="h-4 w-full" />

                          <div className="bg-[#0A192F] relative overflow-hidden border border-accent-blue/20 rounded-2xl p-6 shadow-2xl">
                            <div
                              className="absolute inset-0 opacity-[0.05] pointer-events-none"
                              style={{
                                backgroundImage:
                                  "radial-gradient(circle at 1px 1px, rgba(91,155,213,0.4) 1px, transparent 0)",
                                backgroundSize: "1.5rem 1.5rem",
                              }}
                            />

                            <div className="relative z-10 space-y-4">
                              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-2 h-2 bg-accent-blue rounded-full" />
                                  <h3 className="label-tech text-white !text-[11px]">
                                    Marine &amp; Industrial Inventory
                                  </h3>
                                </div>
                                <Link
                                  href="/products"
                                  onClick={() => setActiveDropdown(null)}
                                  className="text-[10px] font-tech font-bold uppercase tracking-widest text-accent-blue hover:text-white transition-colors"
                                >
                                  View All →
                                </Link>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                {link.categories?.map((cat) => (
                                  <Link
                                    key={cat.slug}
                                    href={`/products?category=${cat.slug}`}
                                    className="group/item flex items-center justify-between text-sm py-2.5 px-3 rounded-lg transition-all hover:bg-white/5 hover:text-white text-white/75"
                                    onClick={() => setActiveDropdown(null)}
                                  >
                                    <span className="font-medium">{cat.name}</span>
                                    <ChevronRight
                                      size={12}
                                      className="opacity-40 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all text-accent-blue"
                                    />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link key={link.label} href={link.href!} className={linkClasses}>
                  {link.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-[2px] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    } bg-white`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden md:flex px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-full shadow-lg bg-white text-[#1B3A5C] hover:bg-white/90"
            >
              Quote
            </Link>

            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 transition-all rounded-full z-[110] relative ${
                isMenuOpen
                  ? "bg-[#1B3A5C] text-white"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-md lg:hidden"
            />

            <m.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-[90] w-[85%] max-w-sm bg-background border-l border-primary/20 shadow-2xl lg:hidden flex flex-col h-[100dvh] overflow-hidden"
              data-lenis-prevent
            >
              <div className="shrink-0 p-6 pt-8 border-b border-primary/10 flex items-center justify-between bg-background/80 backdrop-blur-md relative">
                <h2 className="font-sans text-xl font-black tracking-tight uppercase text-foreground">
                  DELTA <span className="text-primary italic">Impex</span>
                </h2>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close navigation"
                  className="p-2 hover:bg-primary/10 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div
                className="flex-1 overflow-y-auto px-6 py-6 space-y-5 custom-scrollbar relative z-10 overscroll-contain"
                data-lenis-prevent
              >
                <div className="space-y-3">
                  {navLinks.map((link, i) => {
                    const isDropdown = !!link.dropdownId;
                    const isExpanded = expandedMobileId === link.label;

                    return (
                      <div key={link.label} className="space-y-2">
                        {isDropdown ? (
                          <button
                            onClick={() =>
                              setExpandedMobileId(isExpanded ? null : link.label)
                            }
                            className="w-full flex items-center justify-between group py-2"
                          >
                            <div className="space-y-0.5 text-left">
                              <p className="font-mono text-[8px] text-primary/60 tracking-widest">
                                0{i + 1}
                              </p>
                              <h2 className="text-lg font-black uppercase tracking-tight text-foreground group-hover:text-primary transition-colors">
                                {link.label}
                              </h2>
                            </div>
                            <ChevronDown
                              size={18}
                              className={`text-muted-foreground transition-transform duration-300 ${
                                isExpanded ? "rotate-180 text-primary" : ""
                              }`}
                            />
                          </button>
                        ) : (
                          <Link
                            href={link.href!}
                            onClick={() => setIsMenuOpen(false)}
                            className="block py-2 group"
                          >
                            <p className="font-mono text-[8px] text-primary/60 tracking-widest">
                              0{i + 1}
                            </p>
                            <h2 className="text-lg font-black uppercase tracking-tight text-foreground group-hover:text-primary transition-colors">
                              {link.label}
                            </h2>
                          </Link>
                        )}

                        <AnimatePresence>
                          {isExpanded && link.categories && (
                            <m.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 space-y-2.5 py-2 border-l border-primary/20 ml-1">
                                <Link
                                  href="/products"
                                  className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2"
                                  onClick={() => setIsMenuOpen(false)}
                                >
                                  All Marine &amp; Industrial Parts
                                </Link>
                                {link.categories.map((cat) => (
                                  <Link
                                    key={cat.slug}
                                    href={`/products?category=${cat.slug}`}
                                    className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors flex items-center gap-2.5 py-1"
                                    onClick={() => setIsMenuOpen(false)}
                                  >
                                    <span className="w-1.5 h-1.5 bg-accent/40 rounded-full" />
                                    {cat.name}
                                  </Link>
                                ))}
                              </div>
                            </m.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-6 border-t border-primary/10 mt-auto">
                  <h3 className="font-mono text-[8px] font-black uppercase tracking-[0.3em] text-primary/60 mb-3">
                    Direct Support
                  </h3>
                  <a
                    href={SITE_INFO.phoneIndiaHref}
                    className="flex items-center gap-3 group bg-primary/5 p-3.5 border border-primary/10 hover:border-primary/40 transition-all"
                  >
                    <div className="w-9 h-9 bg-background border border-primary/20 flex items-center justify-center rounded-sm">
                      <Phone size={15} className="text-primary" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[7px] font-mono text-primary/60 uppercase">
                        India Sales Desk
                      </span>
                      <span className="text-xs font-mono font-black text-foreground">
                        {SITE_INFO.phoneIndia}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="shrink-0 p-5 border-t border-primary/10 bg-background/80 backdrop-blur-md">
                <div className="flex items-center gap-6 justify-center">
                  <Link
                    href="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail size={18} />
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
