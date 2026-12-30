import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Laptop, Layers, ShieldCheck, Zap } from 'lucide-react';
import whyPatnaRiverfront from '../assets/whyPatnaRiverfront.jpg';
import SectionHeader from './sectionHeader';
import { whyPararoboPillars } from '../utils/siteData';

const previewTabs = [
  {
    id: 'architecture',
    label: 'Architecture',
    icon: Layers,
    heading: 'Clean Modular Codebases',
    detail: 'Predictable folder structures, reusable components, and zero vendor lock-in.',
  },
  {
    id: 'performance',
    label: 'Performance',
    icon: Zap,
    heading: 'Speed & Responsiveness',
    detail: 'Optimized asset loading, fluid transitions, and responsive layouts across devices.',
  },
  {
    id: 'security',
    label: 'Security',
    icon: ShieldCheck,
    heading: 'Built-In Safeguards',
    detail: 'Validated inputs, role-based access patterns, and clean deployment pipelines.',
  },
];

export default function WhyPararobo() {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = previewTabs[activeTab];
  const TabIcon = currentTab.icon;

  return (
    <section
      id="why-pararobo"
      className="section-shell relative overflow-hidden bg-sage/30"
    >
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-ice/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: White-Framed Riverfront Depth + Interactive Laptop Workbench */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-6"
          >
            <div className="tilted-photo-card relative bg-ivory">
              <img
                src={whyPatnaRiverfront}
                alt="Patna riverfront promenade"
                className="h-[360px] w-full object-cover sm:h-[430px]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/20 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute bottom-5 left-4 right-4 sm:left-6 sm:right-6">
                <div className="glass-pill-card rounded-t-2xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/10 pb-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-charcoal">
                      <Laptop className="h-4 w-4 text-electric" />
                      Engineering Workbench
                    </div>
                    <div className="flex gap-1.5">
                      {previewTabs.map((tab, idx) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(idx)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            idx === activeTab
                              ? 'bg-electric text-ivory'
                              : 'bg-ice/75 text-charcoal/75 hover:bg-ice'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ice text-electric">
                      <TabIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold text-charcoal">
                        {currentTab.heading}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-charcoal/75">
                        {currentTab.detail}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mx-auto h-2.5 w-[92%] rounded-b-xl bg-charcoal/85" />
              </div>
            </div>
          </motion.div>

          {/* Right: Pillars */}
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Why Pararobo"
              title="Built for Teams That Value"
              accentText="Clarity & Speed"
              subtitle="We combine product thinking with disciplined software craftsmanship—understanding the real needs of growing businesses in Patna and beyond."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {whyPararoboPillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-pill-card rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ice font-heading text-xs font-bold text-electric">
                      {pillar.number}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-electric" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75 sm:text-sm">
                    {pillar.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
