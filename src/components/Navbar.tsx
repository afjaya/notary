import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import { LanguageToggle } from './LanguageToggle';
import { MegaMenu } from './MegaMenu';
import {
  Menu,
  X,
  ChevronDown,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Clock,
  Building
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const { language } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: language === 'en' ? 'Home' : 'Beranda' },
    { path: '/about', label: language === 'en' ? 'About Us' : 'Tentang Kami' },
    {
      path: '/services',
      label: language === 'en' ? 'Services' : 'Layanan',
      hasMegaMenu: true
    },
    { path: '/checklists', label: language === 'en' ? 'Checklists' : 'Syarat Dokumen' },
    { path: '/articles', label: language === 'en' ? 'Articles' : 'Artikel Hukum' },
    { path: '/faq', label: 'FAQ' },
    { path: '/contact', label: language === 'en' ? 'Contact' : 'Kontak' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Corporate Bar */}
      <div className="bg-[#071C38] text-slate-300 text-xs py-2 px-4 border-b border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              {siteConfig.address.subdistrict}, {siteConfig.address.city}
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              {siteConfig.operatingHours.weekdays[language]}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              {siteConfig.contact.phone}
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              {siteConfig.contact.email}
            </a>
            <LanguageToggle />
          </div>
        </div>
      </div>

      {/* Main Header Navbar - Tambahkan relative di sini */}
      <nav
        className={`w-full relative transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B2E59]/95 backdrop-blur-md shadow-lg py-3 border-b border-amber-500/20'
            : 'bg-[#0B2E59] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo & Titles */}
          <Link to="/" className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 flex items-center justify-center shadow-md border border-amber-300/40 shrink-0 group-hover:scale-105 transition-transform">
              <Building className="w-5 h-5 text-[#071C38]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg md:text-xl text-white tracking-tight group-hover:text-amber-300 transition-colors">
                {siteConfig.notaryName}
              </span>
              <span className="text-[11px] font-medium tracking-wider text-amber-400 uppercase">
                {siteConfig.tagline[language]}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              if (link.hasMegaMenu) {
                return (
                  <div
                    key={link.path}
                    className="relative py-1"
                    onMouseEnter={() => setIsMegaMenuOpen(true)}
                    onMouseLeave={() => setIsMegaMenuOpen(false)}
                  >
                    <Link
                      to={link.path}
                      className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1 rounded-md ${
                        isActive || isMegaMenuOpen
                          ? 'text-amber-400 bg-white/10'
                          : 'text-slate-200 hover:text-amber-300 hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isMegaMenuOpen ? 'rotate-180 text-amber-400' : 'text-slate-400'
                        }`}
                      />
                    </Link>

                    {isMegaMenuOpen && (
                      <MegaMenu onClose={() => setIsMegaMenuOpen(false)} />
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors rounded-md ${
                    isActive
                      ? 'text-amber-400 bg-white/10 font-bold'
                      : 'text-slate-200 hover:text-amber-300 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop Action CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/book"
              className="gold-gradient hover:brightness-110 text-[#071C38] px-4 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              {language === 'en' ? 'Book Appointment' : 'Buat Janji Temu'}
            </Link>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#071C38] border-b border-amber-500/20 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg text-sm font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-amber-500/20 text-amber-300 font-bold'
                        : 'text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
              <Link
                to="/book"
                onClick={() => setIsMobileMenuOpen(false)}
                className="gold-gradient text-[#071C38] text-center py-3 rounded-lg font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                {language === 'en' ? 'Book Appointment' : 'Buat Janji Temu'}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};