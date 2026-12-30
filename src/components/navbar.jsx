import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from './brandLogo';
import { navItems } from '../utils/siteData';
import { useScrollSpy } from '../utils/useScrollSpy';

const sectionIds = navItems.map((item) => item.id);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useScrollSpy(sectionIds, 160);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/90 bg-white/95 px-4 py-2.5 shadow-card backdrop-blur-md sm:px-6">
        <BrandLogo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm font-semibold transition-colors duration-200 focus-ring rounded-full ${
                  isActive
                    ? 'text-electric'
                    : 'text-charcoal/80 hover:text-electric'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-electric" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-warmOrange px-5 py-2.5 text-sm font-bold text-charcoal shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-electric hover:text-ivory focus-ring"
          >
            Let&apos;s Talk
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-ivory text-charcoal lg:hidden focus-ring"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white bg-white/95 p-4 shadow-card backdrop-blur-md lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-ice text-electric'
                        : 'text-charcoal/85 hover:bg-ice/50'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-warmOrange px-4 py-3 text-sm font-bold text-charcoal"
              >
                Let&apos;s Talk
                <ArrowRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
