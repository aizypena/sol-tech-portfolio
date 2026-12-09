import { ArrowUpRight } from 'lucide-react';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { projects } from '../../data/projects';

function ProjectVisual({ id, index }: { id: string; index: number }) {
  if (id === 'fintrack') return <div className="absolute inset-[9%] rounded-xl bg-[#10130f] p-4 shadow-2xl sm:p-6"><div className="flex items-center justify-between"><b className="text-xs">Flux / Finance</b><span className="h-7 w-7 rounded-full bg-mint"/></div><div className="mt-7 grid grid-cols-3 gap-2"><div className="col-span-2 rounded-lg bg-[#eae8df] p-4 text-black"><small className="font-mono text-[7px]">NET BALANCE</small><p className="mt-4 text-2xl font-extrabold">$248,900</p><div className="mt-5 flex h-10 items-end gap-1">{[30,45,38,68,54,82,67,95].map((n,i)=><i key={i} className="flex-1 bg-accent-500" style={{height:`${n}%`}}/>)}</div></div><div className="rounded-lg bg-accent-500 p-3 text-black"><small className="font-mono text-[7px]">GROWTH</small><p className="mt-6 text-xl font-black">+34%</p></div></div></div>;
  if (id === 'medibook') return <><div className="absolute left-[12%] top-[14%] h-[72%] w-[40%] rotate-[-5deg] rounded-[24px] border-[5px] border-[#111] bg-[#f2efe5] p-3 text-black shadow-2xl"><div className="mx-auto h-1 w-8 rounded bg-black/20"/><p className="mt-5 text-[9px] font-bold">Hello, Elena</p><p className="mt-1 text-lg font-black">Find your doctor</p><div className="mt-3 rounded-xl bg-accent-500 p-3 text-[8px] font-bold">Your appointment · 10:30 AM</div></div><div className="absolute bottom-[10%] right-[12%] h-[66%] w-[38%] rotate-[7deg] rounded-[24px] border-[5px] border-[#111] bg-mint p-3 text-black shadow-2xl"><div className="mx-auto h-1 w-8 rounded bg-black/20"/><div className="mx-auto mt-8 h-14 w-14 rounded-full bg-[#1b2118]"/><p className="mt-4 text-center text-xs font-black">Dr. Sarah Kim</p><p className="text-center text-[8px]">Cardiologist</p></div></>;
  return <div className="absolute inset-[10%] overflow-hidden rounded-2xl border border-black/10 bg-[#f2efe8] shadow-2xl"><div className="flex h-10 items-center justify-between border-b border-black/10 px-4 text-black"><b className="text-[10px]">{index % 2 ? 'NOVA' : 'ORBIT'}</b><div className="flex gap-3 text-[7px]"><span>Products</span><span>About</span><span>Cart (2)</span></div></div><div className="grid h-full grid-cols-2 text-black"><div className="p-5"><p className="font-mono text-[7px] text-black/50">NEW COLLECTION / 26</p><p className="mt-3 text-2xl font-black leading-none">Designed for<br/>daily motion.</p><span className="mt-5 inline-block rounded-full bg-black px-3 py-1.5 text-[7px] font-bold text-white">Shop collection</span></div><div className="m-3 rounded-xl bg-[radial-gradient(circle_at_50%_40%,#ff9b63,#ff6b18_40%,#80310b)]"/></div></div>;
}

export function Portfolio() {
  return <Section id="portfolio" className="bg-[#efede5] text-surface-950">
    <div className="flex items-end justify-between gap-6">
      <SectionHeading
        surface="light"
        eyebrow="02 — Selected work"
        title="Built to move the needle."
        subtitle="A selection of platforms and experiences shaped around real business outcomes."
      />
      <span className="label mb-16 hidden text-[9px] text-[#565950] sm:block">Selected / 2024—2026</span>
    </div>
    <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">{projects.slice(0,4).map((project,i) => <article key={project.id} className={i === 0 ? 'md:col-span-2' : ''}><div className={`group relative overflow-hidden rounded-[22px] ${i === 0 ? 'aspect-[16/8] bg-[#b8f742]' : i === 1 ? 'aspect-[4/3] bg-[#ff6b18]' : 'aspect-[4/3] bg-[#c7c5bb]'}`}><ProjectVisual id={project.id} index={i}/><div className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-surface-950 text-white transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4"/></div></div><div className="mt-5 flex items-start justify-between gap-5"><div><p className="font-mono text-[9px] uppercase tracking-wider text-black/45">{project.techTags.slice(0,3).join(' / ')}</p><h3 className="mt-2 text-2xl font-bold tracking-[-.04em] sm:text-3xl">{project.title}</h3></div><p className="hidden max-w-xs text-sm leading-6 text-black/55 lg:block">{project.description}</p></div></article>)}</div>
  </Section>;
}
