"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Phone, MessageSquare, ChevronRight, Sparkles } from "lucide-react";

const navLinks = [
  { name: "Home", href: "https://devfashion.in/", path: "/", hostname: "devfashion.in" },
  { name: "About", href: "https://about.devfashion.in/", path: "/about", hostname: "about.devfashion.in" },
  { name: "Classes", href: "https://classes.devfashion.in/", path: "/classes", hostname: "classes.devfashion.in" },
  { name: "Services", href: "https://services.devfashion.in/", path: "/services", hostname: "services.devfashion.in" },
  { name: "jewellery", href: "https://jewelry.devfashion.in/", path: "/jewelry", hostname: "jewelry.devfashion.in", badge: "NEW" },
  { name: "Gallery", href: "https://gallery.devfashion.in/", path: "/gallery", hostname: "gallery.devfashion.in" },
  { name: "Contact", href: "https://contact.devfashion.in/", path: "/contact", hostname: "contact.devfashion.in" },
  { name: "Reviews", href: "https://reviews.devfashion.in/", path: "/reviews", hostname: "reviews.devfashion.in" },
];

const subscribeToHostname = () => () => {};
const getHostnameSnapshot = () => window.location.hostname;
const getServerHostnameSnapshot = () => "";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const hostname = useSyncExternalStore(
    subscribeToHostname,
    getHostnameSnapshot,
    getServerHostnameSnapshot,
  );
  const pathname = usePathname();
  const isMainHostname =
    hostname === "devfashion.in" || hostname === "www.devfashion.in";
  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (link.name === "Home") {
      return isMainHostname && pathname === "/";
    }
    return (
      hostname === link.hostname ||
      (isMainHostname && pathname === link.path)
    );
  };

  // Handle navbar background blur on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open to prevent erratic background scrolling
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close mobile drawer on route change
  useEffect(() => {
    queueMicrotask(() => setIsOpen(false));
  }, [pathname]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-[#EFEBE4] py-2.5"
            : "bg-white/90 backdrop-blur-md border-b border-[#EFEBE4] py-3.5 sm:py-4"
        }`}
      >
        <div className="site-container">
          <div className="flex justify-between items-center w-full">
            {/* Logo with official brand image */}
            <Link href="https://devfashion.in/" className="flex items-center gap-2.5 group shrink-0">
              <div className="relative h-10 w-10 sm:h-11 sm:w-11 overflow-hidden rounded-full border border-gold-300 shadow-sm shrink-0 bg-white p-0.5">
                <Image
                  src="/logo.jpg"
                  alt="Dev Fashion Official Logo"
                  fill
                  className="object-contain p-0.5"
                  priority
                />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-serif text-lg sm:text-xl tracking-[0.14em] font-bold text-stone-950 group-hover:text-gold-600 transition-colors leading-none">
                  DEV FASHION
                </span>
                <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-gold-600 uppercase font-semibold mt-1">
                  Bridal Blouse Designer 
                </span>
              </div>
            </Link>

            {/* Desktop Navigation — Centered with responsive gap (gap-2.5 on tablet lg, gap-8 on desktop xl) */}
            <nav className="hidden lg:flex items-center gap-2.5 xl:gap-8">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-[10.5px] xl:text-xs tracking-[0.08em] xl:tracking-[0.18em] uppercase font-semibold transition-colors duration-200 relative py-1 inline-flex items-center gap-1 xl:gap-1.5 ${
                      isActive
                        ? "text-gold-600 font-bold"
                        : "text-stone-800 hover:text-gold-600"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.badge && (
                      <span className="text-[8px] xl:text-[9px] px-1 xl:px-1.5 py-0.5 bg-[#B8324A] text-gold-300 font-sans tracking-widest font-bold rounded-xs uppercase leading-none inline-flex items-center">
                        {link.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-500 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden lg:block shrink-0">
              <Link
                href="https://contact.devfashion.in/#booking"
                className="inline-flex items-center gap-1.5 xl:gap-2 px-3 xl:px-5 py-2 xl:py-2.5 bg-stone-900 text-white hover:bg-gold-600 hover:text-white text-[9.5px] xl:text-[11px] font-semibold tracking-[0.12em] xl:tracking-[0.2em] uppercase transition-all duration-300 shadow-sm border border-stone-900 hover:border-gold-600"
              >
                Book Consultation
                <ArrowRight className="w-3 h-3 xl:w-3.5 xl:h-3.5" />
              </Link>
            </div>

            {/* Mobile / Tablet Hamburger & Call */}
            <div className="lg:hidden flex items-center gap-2">
              <a
                href="tel:+918098558923"
                className="p-2 text-stone-800 hover:text-gold-600 border border-stone-200 rounded-full bg-stone-50"
                aria-label="Call Dev Fashion"
              >
                <Phone className="w-4 h-4" />
              </a>

              <button
                onClick={() => setIsOpen(true)}
                className="p-2 text-stone-950 hover:text-gold-600 focus:outline-none bg-stone-900 text-white rounded-none flex items-center justify-center gap-1.5 px-3 py-2 text-xs uppercase tracking-widest font-semibold"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Slide-Out Drawer Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Slide-Out Drawer Panel */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-xs sm:w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col justify-between overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header with Logo */}
        <div className="p-4 border-b border-gold-150 flex items-center justify-between bg-gold-50/50">
          <div className="flex items-center gap-2.5">
            <div className="relative h-9 w-9 rounded-full border border-gold-300 shadow-sm shrink-0 bg-white p-0.5 overflow-hidden">
              <Image
                src="/logo.jpg"
                alt="Dev Fashion Official Logo"
                fill
                className="object-contain p-0.5"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base tracking-widest font-bold text-stone-950 leading-none">
                DEV FASHION
              </span>
              <span className="text-[8px] tracking-[0.2em] text-gold-600 uppercase font-semibold mt-1">
                Bridal Blouse Designer
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 bg-stone-900 text-white hover:bg-gold-600 flex items-center justify-center transition-colors focus:outline-none shadow-md"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <div className="flex-1 px-6 py-6 space-y-2 overflow-y-auto">
          <div className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-600 mb-4 pb-2 border-b border-gold-100 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Navigation Menu
          </div>

          {navLinks.map((link) => {
            const isActive = isLinkActive(link);
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className={`flex items-center justify-between py-3.5 px-3 text-sm tracking-[0.15em] uppercase font-semibold border-b border-stone-100 transition-all ${
                  isActive
                    ? "text-gold-600 bg-gold-50/50 border-gold-200 pl-4"
                    : "text-stone-850 hover:text-gold-600 hover:pl-4"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-[9px] px-1.5 py-0.5 bg-stone-900 text-gold-300 font-sans tracking-widest font-bold rounded-sm uppercase">
                      {link.badge}
                    </span>
                  )}
                </div>
                <ChevronRight className={`w-4 h-4 ${isActive ? "text-gold-600" : "text-stone-300"}`} />
              </Link>
            );
          })}
        </div>

        {/* Drawer Bottom Quick Contact CTAs */}
        <div className="p-6 border-t border-gold-150 bg-stone-50 space-y-3">
          <Link
            href="https://contact.devfashion.in/#booking"
            onClick={handleLinkClick}
            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-stone-900 text-white hover:bg-gold-600 text-xs font-semibold tracking-widest uppercase transition-all shadow-md"
          >
            Book Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="https://wa.me/918098558923?text=Hi%20Dev%20Fashion%2C%20I'd%20like%20to%20enquire%20about%20your%20tailoring%20and%20courses."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-5 py-3 border border-stone-900 text-stone-950 hover:bg-gold-50 text-xs font-semibold tracking-widest uppercase transition-all"
          >
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            WhatsApp Inquiry
          </a>

          <div className="pt-2 text-center">
            <a
              href="tel:+918098558923"
              className="text-xs text-stone-600 hover:text-gold-600 font-semibold tracking-wider inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-gold-600" />
              +91 80985 58923
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
