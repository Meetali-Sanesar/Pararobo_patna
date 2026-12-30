import pararoboLogo from '../assets/pararoboLogo.jpg';

export default function BrandLogo({ dark = false }) {
  return (
    <a
      href="#hero"
      className="inline-flex items-center gap-3 group focus-ring rounded-xl"
      aria-label="Pararobo Infotech Home"
    >
      <span
        className={`relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
          dark
            ? 'border-white/20 bg-white p-0.5 shadow-sm'
            : 'border-charcoal/10 bg-white p-0.5 shadow-sm'
        }`}
      >
        <img
          src={pararoboLogo}
          alt="Pararobo Infotech LLP Logo"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-base font-bold tracking-tight ${
            dark ? 'text-ivory' : 'text-charcoal'
          }`}
        >
          Pararobo
        </span>
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
            dark ? 'text-ice/80' : 'text-electric'
          }`}
        >
          Infotech
        </span>
      </span>
    </a>
  );
}
