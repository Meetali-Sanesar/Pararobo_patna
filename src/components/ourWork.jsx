import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe,
  Smartphone,
} from 'lucide-react';
import SectionHeader from './sectionHeader';
import { workCaseStudies } from '../utils/siteData';

function WebsiteMockup() {
  return (
    <div className="rounded-2xl border border-charcoal/10 bg-ivory p-3 shadow-soft">
      <div className="flex items-center justify-between border-b border-charcoal/10 pb-2">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-warmOrange" />
          <span className="h-2 w-2 rounded-full bg-charcoal/25" />
          <span className="h-2 w-2 rounded-full bg-charcoal/25" />
        </div>
        <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-medium text-charcoal/60 border border-charcoal/10">
          portal.commerce.app
        </span>
      </div>
      <div className="mt-3 space-y-2.5">
        <div className="flex items-center justify-between rounded-xl bg-ice/75 p-2.5">
          <div>
            <p className="text-[11px] font-bold text-charcoal">Catalog &amp; Orders</p>
            <p className="text-[10px] text-charcoal/65">Multi-branch sync</p>
          </div>
          <Globe className="h-4 w-4 text-electric" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-white p-2 border border-charcoal/10">
            <div className="h-2 w-12 rounded bg-electric/75" />
            <div className="mt-1.5 h-1.5 w-16 rounded bg-charcoal/15" />
          </div>
          <div className="rounded-lg bg-white p-2 border border-charcoal/10">
            <div className="h-2 w-10 rounded bg-warmOrange" />
            <div className="mt-1.5 h-1.5 w-14 rounded bg-charcoal/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="mx-auto w-48 rounded-[1.75rem] border-4 border-charcoal bg-ivory p-3 shadow-soft">
      <div className="mx-auto mb-2.5 h-1.5 w-12 rounded-full bg-charcoal/20" />
      <div className="space-y-2">
        <div className="flex items-center justify-between rounded-xl bg-charcoal p-2.5 text-ivory">
          <span className="text-[10px] font-semibold">Field Dispatch</span>
          <Smartphone className="h-3.5 w-3.5 text-warmOrange" />
        </div>
        <div className="rounded-xl bg-sage/60 p-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-charcoal">
            <CheckCircle2 className="h-3 w-3 text-electric" />
            Route Synced
          </div>
          <div className="mt-1.5 h-1.5 w-full rounded bg-charcoal/15" />
        </div>
        <div className="rounded-xl bg-white p-2 border border-charcoal/10">
          <div className="h-1.5 w-16 rounded bg-electric/70" />
          <div className="mt-1 h-1.5 w-24 rounded bg-charcoal/15" />
        </div>
      </div>
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="rounded-2xl border border-charcoal/15 bg-charcoal p-3.5 text-ivory shadow-soft">
      <div className="flex items-center justify-between border-b border-ice/15 pb-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-warmOrange">
          Telemetry Console
        </span>
        <Activity className="h-3.5 w-3.5 text-ice" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="col-span-2 rounded-xl bg-white/10 p-2.5">
          <div className="flex items-end gap-1.5 h-12">
            <span className="w-3 rounded-t bg-ice/50 h-5" />
            <span className="w-3 rounded-t bg-electric h-9" />
            <span className="w-3 rounded-t bg-ice/70 h-7" />
            <span className="w-3 rounded-t bg-warmOrange h-11" />
            <span className="w-3 rounded-t bg-electric h-8" />
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-xl bg-electric/35 p-2">
          <BarChart3 className="h-4 w-4 text-warmOrange" />
          <span className="text-[10px] font-semibold text-ivory">Live Feed</span>
        </div>
      </div>
    </div>
  );
}

export default function OurWork() {
  const renderPreview = (type) => {
    if (type === 'mobile') return <MobileMockup />;
    if (type === 'dashboard') return <DashboardMockup />;
    return <WebsiteMockup />;
  };

  return (
    <section id="work" className="section-shell relative overflow-hidden bg-ice/35">
      <div
        className="dot-pattern pointer-events-none absolute bottom-10 left-10 h-24 w-24 opacity-50"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Our Work"
            title="Product Previews Across"
            accentText="Web & Mobile"
            subtitle="Interactive architecture blueprints showing the interfaces and workflows we design for modern organizations."
          />
          <a
            href="#contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-warmOrange px-6 py-3 text-sm font-bold text-charcoal shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-electric hover:text-ivory focus-ring"
          >
            Plan Your Build
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {workCaseStudies.map((study, idx) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-pill-card group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
            >
              <div>
                <div className="rounded-2xl bg-ice/60 p-4 border border-white">
                  {renderPreview(study.type)}
                </div>

                <span className="mt-6 inline-block text-xs font-bold uppercase tracking-[0.14em] text-electric">
                  {study.category}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-charcoal">
                  {study.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                  {study.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-charcoal/10 pt-5">
                {study.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-charcoal/80 border border-charcoal/10"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
