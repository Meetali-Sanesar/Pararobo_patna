import { motion } from 'framer-motion';

export function OrangeUnderline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 16"
      fill="none"
      aria-hidden="true"
      className={`w-full h-3 ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M3 11.5C58 4 148 2.5 217 9"
        stroke="#FFB86B"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SectionHeader({
  eyebrow,
  title,
  accentText,
  titleAfter,
  subtitle,
  align = 'left',
  dark = false,
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold tracking-[0.04em] ${
            dark
              ? 'bg-ice/10 text-ice border border-ice/20'
              : 'bg-ice/80 text-electric border border-white'
          }`}
        >
          <span className="h-3.5 w-1 rounded-full bg-warmOrange" />
          {eyebrow}
        </span>
      )}

      <h2
        className={`mt-4 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          dark ? 'text-ivory' : 'text-charcoal'
        }`}
      >
        {title}{' '}
        {accentText && (
          <span className="relative inline-block text-electric">
            {accentText}
            <OrangeUnderline className="absolute -bottom-2 left-0" />
          </span>
        )}{' '}
        {titleAfter}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-ice/80' : 'text-charcoal/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
