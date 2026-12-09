import { Quote } from 'lucide-react';
import { Section } from '../ui/Section';
import { testimonials } from '../../data/testimonials';
export function Testimonials() {
  const featured = testimonials[0];
  return <Section id="testimonials" className="bg-accent-500 text-surface-950"><div className="grid gap-10 lg:grid-cols-[.45fr_1fr] lg:gap-20"><div><p className="label text-[10px] text-black/60">04 — Client signals</p><Quote className="mt-8 h-12 w-12" strokeWidth={1.5}/></div><div><blockquote className="display-text text-[clamp(2.2rem,5vw,4.8rem)] font-semibold">“{featured.quote}”</blockquote><div className="mt-10 flex items-center justify-between border-t border-black/20 pt-5"><div><p className="font-bold">{featured.author}</p><p className="mt-1 text-xs text-black/55">{featured.company}</p></div><div className="flex gap-1.5" aria-label="5 out of 5 stars">{[1,2,3,4,5].map(n=><span key={n}>★</span>)}</div></div></div></div></Section>;
}
