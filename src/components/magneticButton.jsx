import { motion } from 'framer-motion';

export default function MagneticButton({
  children,
  href,
  type = 'button',
  variant = 'primary',
  className = '',
  onClick,
  disabled = false,
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-200 focus-ring disabled:opacity-60 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-electric text-ivory hover:bg-charcoal shadow-soft',
    secondary:
      'bg-ivory text-charcoal border border-charcoal/15 hover:border-electric hover:text-electric',
    accent: 'bg-warmOrange text-charcoal hover:bg-ivory shadow-soft',
  };

  const combined = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={combined}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={combined}
    >
      {children}
    </motion.button>
  );
}
