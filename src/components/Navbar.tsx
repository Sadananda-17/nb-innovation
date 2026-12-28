"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Globe,
  Menu,
  X,
  User,
  Shield,
  ChevronDown,
  Mail,
  Phone,
  MessageCircle,
} from "lucide-react";
import { BrandLogo, InstagramIcon } from "./BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { LOCALE_LABELS, Locale } from "@/lib/i18n";
import { SearchModal } from "./SearchModal";

interface AuthUser {
  id: string;
  fullName: string;
  role: "CLIENT" | "STAFF" | "ADMIN";
}

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : { user: null }))
      .then((d) => setUser(d.user || null))
      .catch(() => setUser(null));
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/categories", label: t.nav.categories },
    { href: "/journey", label: t.nav.journey },
    { href: "/fssai", label: t.nav.fssai },
    { href: "/testing-equipment", label: t.nav.testing },
    { href: "/machinery", label: t.nav.machinery },
    { href: "/gallery", label: t.nav.gallery },
  ];

  return (
    <>
      {/* Top Utility Bar — Email & Mobile on Left */}
      <div className="bg-[#050608] border-b border-zinc-800/70 text-xs sm:text-sm text-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto">
            <a
              href="mailto:nandanbandal123@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>nandanbandal123@gmail.com</span>
            </a>
            <a
              href="tel:+918762784848"
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+91 8762784848</span>
            </a>
          </div>
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <a
              href="https://wa.me/918762784848"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://www.instagram.com/foodtechx.33?cnvx=OWRic2s0Zm5mMmQ0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>@foodtechx.33</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#090B0D]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <BrandLogo dark />
          </Link>

          <nav className="hidden xl:flex items-center gap-5">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors whitespace-nowrap ${
                    active
                      ? "text-emerald-400"
                      : "text-zinc-100 hover:text-emerald-300"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:text-white hover:border-zinc-700 text-xs transition-colors"
              aria-label="Search website"
            >
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden md:inline">{t.nav.search}</span>
              <kbd className="hidden lg:inline px-1.5 py-0.5 text-[10px] rounded bg-zinc-800 text-zinc-400">
                ⌘K
              </kbd>
            </button>

            <div className="relative">
              <button
                onClick={() => setLangOpen((p) => !p)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:text-white text-xs transition-colors"
                aria-label="Switch language"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span className="uppercase font-semibold">{locale}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-36 rounded-xl border border-zinc-800 bg-[#111418] shadow-xl py-1 z-50">
                  {(["en", "hi", "kn"] as Locale[]).map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setLocale(loc);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-zinc-800/70 ${
                        locale === loc
                          ? "text-emerald-400 font-semibold"
                          : "text-zinc-300"
                      }`}
                    >
                      <span>{LOCALE_LABELS[loc]}</span>
                      <span className="uppercase text-[10px] text-zinc-500">
                        {loc}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <Link
                href={user.role === "ADMIN" || user.role === "STAFF" ? "/admin" : "/dashboard"}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 text-xs font-medium transition-colors"
              >
                {user.role === "ADMIN" ? (
                  <Shield className="w-3.5 h-3.5" />
                ) : (
                  <User className="w-3.5 h-3.5" />
                )}
                <span>{user.role === "ADMIN" ? t.nav.admin : t.nav.clientPortal}</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-200 hover:border-zinc-700 text-xs font-medium transition-colors"
              >
                <User className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.nav.clientPortal}</span>
              </Link>
            )}

            <Link
              href="/contact"
              className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs transition-colors"
            >
              {t.nav.cta}
            </Link>

            <button
              onClick={() => setMobileOpen((p) => !p)}
              className="xl:hidden p-2 rounded-lg border border-zinc-800 text-zinc-300 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden border-t border-zinc-800 bg-[#090B0D] px-4 py-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/portfolio"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"
              >
                {t.nav.portfolio}
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"
              >
                {t.nav.contact}
              </Link>
            </div>
            <div className="pt-3 border-t border-zinc-800 flex items-center gap-2">
              <Link
                href={user ? (user.role === "ADMIN" ? "/admin" : "/dashboard") : "/login"}
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center py-2.5 rounded-lg border border-zinc-700 text-xs font-medium text-white"
              >
                {user ? (user.role === "ADMIN" ? t.nav.admin : t.nav.clientPortal) : "Client Login"}
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center py-2.5 rounded-lg bg-emerald-500 text-zinc-950 text-xs font-semibold"
              >
                {t.nav.cta}
              </Link>
            </div>
          </div>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
