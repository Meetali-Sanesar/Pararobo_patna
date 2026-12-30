import { motion } from 'framer-motion';

export default function ContactCanvas() {
  return (
    <div
      className="relative flex h-[240px] w-full items-center justify-center overflow-hidden sm:h-[260px]"
      aria-hidden="true"
    >
      {/* Ambient Electric Blue & Warm Orange Glow */}
      <div className="absolute h-44 w-44 rounded-full bg-electric/30 blur-3xl" />
      <div className="absolute h-28 w-28 translate-x-10 -translate-y-6 rounded-full bg-warmOrange/20 blur-2xl" />

      {/* Outer Tilted Orbital Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="relative flex h-48 w-48 items-center justify-center rounded-full border border-ice/25"
        style={{ transform: 'perspective(800px) rotateX(62deg) rotateY(-14deg)' }}
      >
        <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-warmOrange shadow-[0_0_16px_rgba(255,184,107,0.85)]" />
        <span className="absolute -bottom-1.5 left-1/3 h-2.5 w-2.5 rounded-full bg-ice shadow-[0_0_12px_rgba(220,234,255,0.8)]" />
      </motion.div>

      {/* Secondary Counter-Rotating Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="absolute flex h-36 w-36 items-center justify-center rounded-full border border-electric/60"
      >
        <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-ice shadow-[0_0_14px_rgba(220,234,255,0.9)]" />
      </motion.div>

      {/* Central Dimensional Core */}
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex h-20 w-20 items-center justify-center rounded-3xl border border-ice/35 bg-gradient-to-br from-electric via-electric/80 to-charcoal shadow-[0_18px_40px_-10px_rgba(34,87,199,0.75)]"
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path
            d="M18 4L30 11V25L18 32L6 25V11L18 4Z"
            stroke="#DCEAFF"
            strokeWidth="1.8"
          />
          <circle cx="18" cy="18" r="5" fill="#FFB86B" />
        </svg>
      </motion.div>
    </div>
  );
}
