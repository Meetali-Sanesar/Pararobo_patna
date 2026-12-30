import { ArrowUpRight } from 'lucide-react';
import BrandLogo from './brandLogo';
import {
  contactPlaceholders,
  navItems,
  serviceOptions,
} from '../utils/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory border-t border-ice/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ice/75">
              Pararobo Infotech designs and engineers scalable web platforms,
              cloud infrastructure, and intelligent automation systems for
              forward-thinking organizations.
            </p>
            <div className="mt-6 space-y-1.5 text-xs text-ice/75">
              <p>
                <a href={`mailto:${contactPlaceholders.email}`} className="hover:text-warmOrange">
                  {contactPlaceholders.email}
                </a>
              </p>
              <p>
                <a
                  href={contactPlaceholders.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-warmOrange"
                >
                  {contactPlaceholders.phone}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-warmOrange">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-ice/80 transition-colors hover:text-warmOrange"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-warmOrange">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceOptions.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-ice/80 transition-colors hover:text-warmOrange"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-warmOrange">
              Ready to Build?
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ice/75">
              Let&apos;s turn your product roadmap into resilient software.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-electric px-4 py-2.5 text-xs font-semibold text-ivory transition-colors hover:bg-warmOrange hover:text-charcoal"
            >
              Contact Us
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ice/10 pt-8 text-xs text-ice/60 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} Pararobo Infotech. All rights reserved.</p>
          <p>Digital Engineering &amp; Intelligent Systems.</p>
        </div>
      </div>
    </footer>
  );
}
