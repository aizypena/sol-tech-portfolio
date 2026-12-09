interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  surface?: 'dark' | 'light';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  surface = 'dark',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';
  const colors = surface === 'light'
    ? { eyebrow: 'text-[#9c360d]', title: 'text-surface-950', subtitle: 'text-[#565950]' }
    : { eyebrow: 'text-accent-400', title: 'text-[#f4f2ea]', subtitle: 'text-[#9da097]' };

  return (
    <div className={`mb-12 max-w-3xl sm:mb-16 ${alignment}`}>
      {eyebrow && <p className={`label mb-5 text-[11px] font-medium ${colors.eyebrow}`}>{eyebrow}</p>}
      <h2 className={`display-text text-[clamp(2.5rem,6vw,5.4rem)] font-semibold ${colors.title}`}>{title}</h2>
      {subtitle && <p className={`mt-6 max-w-2xl text-base leading-7 sm:text-lg ${colors.subtitle}`}>{subtitle}</p>}
    </div>
  );
}
