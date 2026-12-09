import { ArrowUpRight, Cloud, Code2, Globe, PenTool, Server, Smartphone, type LucideIcon } from 'lucide-react';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { services } from '../../data/services';
const icons: Record<string, LucideIcon> = { Globe, Smartphone, PenTool, Code2, Server, Cloud };
export function Services() {
  return <Section id="services" className="relative"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
    <div className="lg:sticky lg:top-28 lg:self-start"><SectionHeading eyebrow="01 — Capabilities" title="From rough idea to remarkable product." subtitle="A senior, cross-functional team that can own the full journey or plug into the part where you need us most." /><a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-mint">Discuss your project <ArrowUpRight className="h-4 w-4" /></a></div>
    <div className="border-t border-white/15">{services.map((service,i) => { const Icon = icons[service.icon] ?? Code2; return <article key={service.id} className="group grid grid-cols-[42px_1fr_auto] gap-3 border-b border-white/15 py-7 transition-colors sm:grid-cols-[64px_1fr_auto] sm:py-9"><span className="font-mono text-[10px] text-accent-400">0{i+1}</span><div><div className="flex items-center gap-3"><Icon className="h-5 w-5 text-white/40 transition-colors group-hover:text-mint"/><h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{service.title}</h3></div><p className="mt-3 max-w-lg text-sm leading-6 text-[#898c84] sm:text-base">{service.description}</p></div><ArrowUpRight className="h-5 w-5 text-white/20 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-400"/></article>})}</div>
  </div></Section>;
}
