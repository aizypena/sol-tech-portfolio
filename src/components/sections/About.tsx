import { ArrowUpRight } from 'lucide-react';
import { Section } from '../ui/Section';
import { team } from '../../data/team';

export function About() {
  return <Section id="about" className="border-b border-white/10"><div className="grid gap-14 lg:grid-cols-[1.2fr_.8fr] lg:gap-24">
    <div><p className="label text-[10px] text-accent-400">03 — The studio</p><h2 className="display-text mt-6 text-[clamp(3rem,7vw,6.5rem)] font-semibold">Small team.<br/>Serious <span className="text-mint">craft.</span></h2><p className="mt-8 max-w-2xl text-lg leading-8 text-[#999c93]">We are a close-knit group of designers and engineers who believe the best work happens when strategy, design, and technology share the same table.</p><div className="mt-10 grid grid-cols-2 border-y border-white/15 sm:grid-cols-3"><div className="border-r border-white/15 py-6"><b className="text-3xl text-accent-400">100%</b><p className="mt-1 text-xs text-white/45">Senior talent</p></div><div className="border-r border-white/15 px-5 py-6"><b className="text-3xl">4.9/5</b><p className="mt-1 text-xs text-white/45">Partner rating</p></div><div className="col-span-2 px-0 py-6 sm:col-span-1 sm:px-5"><b className="text-3xl">12</b><p className="mt-1 text-xs text-white/45">Countries served</p></div></div></div>
    <div className="border-t border-white/15">{team.map((member,i) => <article key={member.id} className="group flex items-center gap-4 border-b border-white/15 py-5"><div className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-mono text-xs font-bold text-surface-950 ${i % 2 ? 'bg-mint' : 'bg-accent-500'}`}>{member.name.split(' ').map(n=>n[0]).join('')}</div><div className="min-w-0 flex-1"><h3 className="font-semibold">{member.name}</h3><p className="mt-1 text-xs text-white/40">{member.role}</p></div><ArrowUpRight className="h-4 w-4 text-white/25 transition-colors group-hover:text-mint"/></article>)}</div>
  </div></Section>;
}
