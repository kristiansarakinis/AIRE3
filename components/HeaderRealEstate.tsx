'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HeaderRealEstate() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: "#features", label: "Features" },
    { href: "#product", label: "Product" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-xl border-b border-aires-border' 
          : 'bg-white/80 backdrop-blur-xl'
      }`}
    >
      <div className="max-w-[980px] mx-auto px-6">
        <nav className="flex items-center justify-between h-11 py-0">
          {/* Left navigation */}
          <div className="hidden lg:flex lg:gap-8 lg:items-center">
            {links.slice(0, 2).map((link) => (
              <Link 
                href={link.href} 
                key={link.href} 
                className="text-[12px] font-normal text-aires-text hover:text-aires-text-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Centered Logo */}
          <Link href="/" className="absolute left-1/2 transform -translate-x-1/2">
            <span className="text-[21px] font-semibold tracking-tight text-aires-black hover:text-aires-blue transition-colors">
              AIRES
            </span>
          </Link>

          {/* Right navigation */}
          <div className="hidden lg:flex lg:gap-8 lg:items-center">
            {links.slice(2).map((link) => (
              <Link 
                href={link.href} 
                key={link.href} 
                className="text-[12px] font-normal text-aires-text hover:text-aires-text-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-5 h-5 text-aires-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-aires-border">
          <div className="max-w-[980px] mx-auto px-6 py-4">
            <div className="flex flex-col space-y-4">
              {links.map((link) => (
                <Link 
                  href={link.href} 
                  key={link.href} 
                  className="text-[17px] font-normal text-aires-text hover:text-aires-blue transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
