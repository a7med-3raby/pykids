"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg py-2" 
        : "bg-transparent py-4"
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-python-yellow via-python-orange to-playful-red flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
              🐍
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-slate-800 dark:text-white">باي كيدز</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">ألعاب البرمجة للأطفال</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {[
              { name: "🏠 الرئيسية", href: "/" },
              { name: "📚 الدروس", href: "/lesson" },
              { name: "🎮 الاختبار", href: "/quiz" },
              { name: "💡 عنا", href: "/about" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-700 dark:text-slate-200 hover:text-python-orange font-bold transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-python-orange transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl bg-white dark:bg-slate-800 shadow-md"
            >
              <svg className="w-6 h-6 text-slate-700 dark:text-white">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden mt-4 p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-xl">
            {[
              { name: "🏠 الرئيسية", href: "/" },
              { name: "📚 الدروس", href: "/lesson" },
              { name: "🎮 الاختبار", href: "/quiz" },
              { name: "💡 عنا", href: "/about" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-slate-700 dark:text-slate-200 hover:text-python-orange font-bold"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}