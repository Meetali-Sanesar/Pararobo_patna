import { motion } from 'framer-motion';
import {
  ArrowRight,
  CloudUpload,
  Code2,
  Handshake,
  Headphones,
  Rocket,
} from 'lucide-react';
import aboutPatnaCity from '../assets/aboutPatnaCity.jpg';
import aboutTechVisual from '../assets/aboutTechVisual.jpg';
import whyPatnaRiverfront from '../assets/whyPatnaRiverfront.jpg';
import SectionHeader from './sectionHeader';
import { companyStats } from '../utils/siteData';

const miniPillars = [
  {
    icon: Rocket,
    title: 'Innovative Solutions',
    description: 'Cutting-edge technology tailored to your needs.',
    badgeBg: 'bg-ice text-electric',
  },
  {
    icon: Handshake,
    title: 'Local Understanding',
    description: 'Insights that connect with regional business growth.',
    badgeBg: 'bg-warmOrange/30 text-charcoal',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'A technology partner you can count on.',
    badgeBg: 'bg-sage text-charcoal',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-shell relative overflow-hidden bg-ivory">
      {/* Soft Ice Blue Organic Blobs & Dot Accents */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-ice/65 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-ice/75 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="dot-pattern pointer-events-none absolute top-12 left-8 h-24 w-24 opacity-60"
        aria-hidden="true"
      />
      <div
        className="dot-pattern pointer-events-none absolute bottom-10 right-10 h-24 w-24 opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left: Tilted White-Framed Photo Collage + Floating 3D Icon Tiles */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg py-6">
              {/* Main Tilted Photo */}
              <div className="tilted-photo-card relative z-10 ml-auto w-[86%] -rotate-2">
                <img
                  src={whyPatnaRiverfront}
                  alt="Patna riverfront view"
                  className="h-64 w-full object-cover sm:h-72"
                />
              </div>

              {/* Top-Left Overlapping Tilted Photo */}
              <div className="tilted-photo-card relative z-20 -mt-56 mr-auto w-[46%] -rotate-6 sm:-mt-64">
                <img
                  src={aboutTechVisual}
                  alt="Modern engineering and cloud systems"
                  className="h-32 w-full object-cover sm:h-36"
                />
              </div>

              {/* Bottom-Left Overlapping Tilted Photo */}
              <div className="tilted-photo-card relative z-20 mt-8 mr-auto w-[44%] rotate-3">
                <img
                  src={aboutPatnaCity}
                  alt="Patna city skyline"
                  className="h-28 w-full object-cover sm:h-32"
                />
              </div>

              {/* Floating 3D-Style Icon Tile: Code */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="icon-tile-3d absolute top-2 right-6 z-30 flex h-16 w-16 items-center justify-center rounded-2xl rotate-6"
                aria-hidden="true"
              >
                <Code2 className="h-7 w-7 text-electric" />
              </motion.div>

              {/* Floating 3D-Style Icon Tile: Cloud */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="icon-tile-3d absolute bottom-4 right-8 z-30 flex h-16 w-16 items-center justify-center rounded-2xl -rotate-3"
                aria-hidden="true"
              >
                <CloudUpload className="h-7 w-7 text-electric" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Editorial Copy & 3 Pastel Feature Mini-Cards */}
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="About Pararobo"
              title="Driving Innovation for"
              accentText="Growing Businesses"
              subtitle="Pararobo Infotech is a technology-driven company focused on delivering innovative and scalable digital solutions. We help businesses in Patna and beyond embrace technology, improve efficiency and achieve sustainable growth."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {miniPillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="glass-pill-card rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${item.badgeBg}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-heading text-xs font-bold leading-tight text-charcoal sm:text-sm">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-charcoal/70">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {companyStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white bg-white/90 px-4 py-3 text-center shadow-soft"
                >
                  <p className="font-heading text-xl font-extrabold text-electric sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-charcoal/75">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 rounded-full bg-electric px-7 py-3.5 text-sm font-bold text-ivory shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-charcoal focus-ring"
              >
                Know More About Us
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
