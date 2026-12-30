import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Layers, Play } from 'lucide-react';
import heroGolghar from '../assets/heroGolghar.jpg';
import aboutTechVisual from '../assets/aboutTechVisual.jpg';
import patnaBiharMuseum from '../assets/patnaBiharMuseum.jpg';
import pararoboLogo from '../assets/pararoboLogo.jpg';
import { OrangeUnderline } from './sectionHeader';

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-ivory pt-28 pb-24 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Full-Bleed Left-to-Right Golghar Backdrop with Soft Ivory Readability Scrim */}
      <div className="pointer-events-none absolute inset-0">
        <motion.img
          src={heroGolghar}
          alt="Golghar Patna golden-hour architectural backdrop"
          style={{ y: bgY }}
          className="h-[112%] w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(246, 244, 239, 0.96) 0%, rgba(246, 244, 239, 0.88) 42%, rgba(246, 244, 239, 0.25) 75%, rgba(246, 244, 239, 0.12) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              'linear-gradient(to top, #F6F4EF 15%, rgba(220, 234, 255, 0.35) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Bottom-Left Soft Ice Blue Organic Wave */}
      <svg
        viewBox="0 0 1440 120"
        className="pointer-events-none absolute bottom-0 left-0 w-full text-ice/75"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,64 C280,120 540,10 920,74 C1180,115 1340,65 1440,36 L1440,120 L0,120 Z"
        />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-charcoal shadow-sm border border-white">
            <span className="h-2 w-2 rounded-full bg-warmOrange" />
            Digital Innovation &amp; Engineering
            <span className="text-charcoal/30">|</span>
            <span className="text-electric">Patna &amp; Beyond</span>
          </span>

          <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl lg:text-[3.55rem] lg:leading-[1.08]">
            Building Smarter Digital Experiences for{' '}
            <span className="relative inline-block text-electric">
              Growing Businesses.
              <OrangeUnderline className="absolute -bottom-2 left-0" />
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/80 sm:text-lg">
            We help businesses transform ideas into powerful digital products
            through innovative technology, intelligent solutions and thoughtful
            design.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-2.5 rounded-full bg-electric px-7 py-3.5 text-sm font-bold text-ivory shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-charcoal focus-ring"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/90 px-5 py-3 text-sm font-bold text-charcoal shadow-sm border border-white transition-all duration-200 hover:-translate-y-0.5 hover:text-electric focus-ring"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-charcoal/20 text-electric">
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
              Explore Our Work
            </a>
          </div>
        </motion.div>

        {/* Right Floating Tilted Cards + Dimensional Laptop & 3D Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 lg:min-h-[430px]"
        >
          <div className="grid grid-cols-2 gap-4 items-center sm:gap-6">
            {/* Tilted Tech Card 1 */}
            <div className="tilted-photo-card -rotate-3 transition-transform duration-500 hover:rotate-0">
              <div className="relative h-44 sm:h-52">
                <img
                  src={aboutTechVisual}
                  alt="Modern cloud and software engineering infrastructure"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-charcoal shadow-sm">
                    <Code2 className="h-3.5 w-3.5 text-electric" />
                    Software Engineering
                  </span>
                </div>
              </div>
            </div>

            {/* Tilted Local Landmark Card 2 */}
            <div className="tilted-photo-card rotate-3 translate-y-6 transition-transform duration-500 hover:rotate-0">
              <div className="relative h-44 sm:h-52">
                <img
                  src={patnaBiharMuseum}
                  alt="Modern architectural landmark in Patna"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-charcoal shadow-sm">
                    <Layers className="h-3.5 w-3.5 text-warmOrange" />
                    Modern Architecture
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Dimensional Laptop UI Card + 3D Canvas Tile */}
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="glass-pill-card flex-1 rounded-2xl p-4">
              <div className="flex items-center justify-between border-b border-charcoal/10 pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-warmOrange" />
                  <span className="h-2 w-2 rounded-full bg-electric" />
                  <span className="h-2 w-2 rounded-full bg-sage" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-electric">
                  Custom Software &amp; AI Automation
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ice text-electric">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-bold text-charcoal">
                      6+ Years · 120+ Projects · 50+ Clients
                    </p>
                    <p className="text-[11px] text-charcoal/70">
                      End-to-end web, mobile, cloud &amp; AI automation with 24/7 dedicated support.
                    </p>
                  </div>
                </div>
                <a
                  href="#contact"
                  aria-label="Start a project"
                  className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-electric text-ivory transition-colors hover:bg-charcoal"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="hidden sm:flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-white bg-white p-2 text-center shadow-card">
              <img
                src={pararoboLogo}
                alt="Pararobo Infotech LLP"
                className="h-12 w-12 object-contain"
              />
              <span className="mt-1 font-heading text-[10px] font-extrabold uppercase tracking-[0.08em] text-electric">
                6+ Years
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
