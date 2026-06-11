"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wrench, Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useQuoteModal } from "@/components/ui/QuoteModal";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openModal } = useQuoteModal();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Plumbing", href: "/plumbing" },
    { name: "Heating & AC", href: "/hvac" },
    { name: "Service Areas", href: "/service-area" },
    { name: "Reviews", href: "/#reviews" },
    { name: "About", href: "/#about" },
  ];

  return (
    <>
      <div className="emergency-strip text-white py-2 px-4 text-center font-label-md uppercase tracking-widest z-50 sticky top-0">
        24/7 Emergency Service Available — Call Now&nbsp;
        <a href="tel:9099825698" className="underline hover:no-underline font-bold">(909) 982-5698</a>
      </div>

      <header
        id="main-header"
        className={cn(
          "bg-surface-container-lowest border-b border-outline-variant shadow-sm sticky top-[36px] z-40 transition-all duration-300 h-20",
          scrolled && "header-scrolled"
        )}
      >
        <nav className="flex justify-between items-center w-full px-4 lg:px-16 max-w-[1280px] mx-auto h-full">
          <Link
            href="/"
            className="text-xl font-bold text-primary flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
          >
            <Wrench className="text-service-blue h-7 w-7" />
            Klaus & Sons
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "transition-colors hover:translate-y-[-1px] inline-block",
                  pathname === link.href
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-primary"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:9099825698"
              className="hidden lg:flex font-bold text-primary hover:text-service-blue transition-colors items-center gap-2 text-sm"
            >
              909-982-5698
            </a>
            <button
              onClick={openModal}
              className="hidden md:block bg-primary text-on-primary px-5 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 hover:shadow-lg"
            >
              Request Service
            </button>
            <button
              className="md:hidden p-2 text-primary hover:bg-surface-variant rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white pt-28 px-6 pb-6 overflow-y-auto md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-xl font-bold py-2 border-b border-outline-variant/30",
                  pathname === link.href ? "text-service-blue" : "text-primary"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-4">
              <a
                href="tel:9099825698"
                className="flex font-bold text-lg text-primary items-center gap-3 py-3 border border-outline-variant rounded-lg justify-center"
              >
                <Phone className="h-5 w-5" />
                909-982-5698
              </a>
              <button
                onClick={() => { setMobileMenuOpen(false); openModal(); }}
                className="bg-primary text-on-primary px-6 py-4 rounded-lg font-bold uppercase transition-all active:scale-95 w-full"
              >
                Request Service
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
