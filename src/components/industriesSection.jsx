import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Building2,
  Factory,
  GraduationCap,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import patnaJpGangaPath from '../assets/patnaJpGangaPath.jpg';
import SectionHeader from './sectionHeader';
import { industriesData } from '../utils/siteData';

const industryIcons = [Activity, GraduationCap, Building2, ShoppingBag, Factory];
const badgeColors = [
  'bg-ice text-electric',
  'bg-ice text-electric',
  'bg-ice text-electric',
  'bg-ice text-electric',
  'bg-ice text-electric',
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="section-shell relative overflow-hidden bg-ivory">
      {/* Soft Ice Blue Decorative Shape */}
      <div
        className="pointer-events-none absolute -top-20 right-1/3 h-80 w-80 rounded-full bg-ice/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Heading + 5 Split-Photo Horizontal Cards */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Industries"
              title="Empowering Diverse Industries in"
              accentText="Patna & Beyond"
              subtitle="From healthcare to education, we deliver tailored digital solutions that drive growth across key industries."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {industriesData.map((industry, index) => {
                const Icon = industryIcons[index % industryIcons.length];
                return (
                  <motion.a
                    key={industry.name}
                    href="#contact"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className={`group relative flex items-center justify-between overflow-hidden rounded-2xl border border-white bg-white/95 p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card focus-ring ${
                      index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    {/* Right-side Faded Industry Photo */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 overflow-hidden">
                      <img
                        src={industry.image}
                        alt={industry.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(90deg, #FFFFFF 8%, rgba(255,255,255,0.65) 45%, rgba(255,255,255,0.08) 100%)',
                        }}
                      />
                    </div>

                    {/* Left Icon + Text */}
                    <div className="relative z-10 max-w-[68%]">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full ${badgeColors[index]}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="mt-2.5 font-heading text-base font-bold text-charcoal">
                        {industry.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-charcoal/70 line-clamp-2">
                        {industry.focus}
                      </p>
                    </div>

                    {/* Circular Arrow Button */}
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-charcoal shadow-sm transition-colors group-hover:bg-electric group-hover:text-ivory">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </motion.a>
                );
              })}
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-warmOrange px-7 py-3.5 text-sm font-bold text-charcoal shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-electric hover:text-ivory focus-ring"
              >
                Explore Our Industries
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Curved Organic-Masked Riverfront Visual + Floating Glass Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl lg:rounded-l-[210px] border-4 border-white shadow-card h-[380px] sm:h-[460px]">
              <img
                src={patnaJpGangaPath}
                alt="Patna riverfront infrastructure supporting growing industries"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="glass-pill-card relative z-20 -mt-12 ml-auto mr-4 max-w-xs rounded-2xl p-4 sm:mr-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ice text-electric">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-heading text-sm font-bold text-charcoal">
                    Industry-Specific Solutions
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal/70">
                    Technology that understands your industry&apos;s unique
                    workflows and needs.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
