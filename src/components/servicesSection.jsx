import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Check,
  Cloud,
  Database,
  Globe,
  Palette,
  Smartphone,
} from 'lucide-react';
import servicesPatnaSahibNight from '../assets/servicesPatnaSahibNight.jpg';
import SectionHeader from './sectionHeader';
import { servicesData } from '../utils/siteData';

const serviceIcons = [Globe, Smartphone, Bot, Cloud, Palette, Database];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = servicesData[activeIndex];
  const ActiveIcon = serviceIcons[activeIndex % serviceIcons.length];

  return (
    <section
      id="services"
      className="section-shell relative overflow-hidden bg-ice/35"
    >
      <div
        className="dot-pattern pointer-events-none absolute top-10 right-10 h-28 w-28 opacity-55"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Our Services"
            title="Scalable Technology Built for"
            accentText="Modern Teams"
            subtitle="Select any practice area below to explore our engineering approach, deliverables, and digital architecture."
          />
          <a
            href="#contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-electric px-6 py-3 text-sm font-bold text-ivory shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-charcoal focus-ring"
          >
            Request a Custom Scope
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Service Selector List */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {servicesData.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              const isActive = index === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-200 focus-ring ${
                    isActive
                      ? 'border-electric/40 bg-white shadow-card'
                      : 'border-white bg-white/75 hover:bg-white hover:shadow-soft'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isActive
                          ? 'bg-electric text-ivory'
                          : 'bg-ice text-electric group-hover:bg-electric group-hover:text-ivory'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-bold text-charcoal sm:text-base">
                        {service.title}
                      </p>
                      <p className="text-xs font-medium text-charcoal/65">
                        {service.tag}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isActive ? 'text-electric translate-x-0.5' : 'text-charcoal/35'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Large Visual Presentation with Illuminated Takht Sri Harmandir Sahib at Night */}
          <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-card lg:col-span-7 min-h-[430px] sm:min-h-[490px]">
            <img
              src={servicesPatnaSahibNight}
              alt="Illuminated Takht Sri Harmandir Sahib at night with reflections on the water"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/55 to-charcoal/20"
              aria-hidden="true"
            />

            <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal shadow-sm">
                  Technology &amp; Digital Solutions
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-warmOrange text-charcoal shadow-soft">
                  <ActiveIcon className="h-5 w-5" />
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="mt-16 rounded-2xl border border-white bg-white/95 p-6 text-charcoal backdrop-blur-md shadow-card sm:p-7"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-electric">
                    <span className="h-2 w-2 rounded-full bg-warmOrange" />
                    {activeService.tag}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-extrabold text-charcoal sm:text-3xl">
                    {activeService.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                    {activeService.description}
                  </p>

                  <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                    {activeService.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-xl bg-ice/60 px-3 py-2 text-xs font-semibold text-charcoal"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-electric" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
