import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

function ProductPanel() {
  return <div className="drift relative mx-auto min-w-0 w-full max-w-[570px] lg:ml-auto">
    <div className="absolute -inset-10 -z-10 bg-[radial-gradient(circle,rgba(255,107,24,.18),transparent_65%)]" />
    <div className="overflow-hidden rounded-[26px] border border-white/15 bg-[#11140f] shadow-[0_30px_100px_rgba(0,0,0,.55)]">
      <div className="flex h-12 items-center justify-between border-b border-white/10 px-4"><div className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-accent-500"/><i className="h-2 w-2 rounded-full bg-white/20"/><i className="h-2 w-2 rounded-full bg-white/20"/></div><span className="label text-[8px] text-white/40">live / product workspace</span><span className="h-2 w-10 rounded-full bg-mint/70"/></div>
      <div className="grid min-h-[360px] grid-cols-[58px_1fr] sm:min-h-[420px] sm:grid-cols-[76px_1fr]">
        <aside className="border-r border-white/10 p-3"><div className="grid aspect-square place-items-center rounded-xl bg-accent-500 text-xs font-black text-black">S</div><div className="mt-8 space-y-5">{[1,2,3,4].map(n => <div key={n} className={`mx-auto h-2.5 rounded-full ${n === 1 ? 'w-7 bg-mint' : 'w-5 bg-white/15'}`}/>)}</div></aside>
        <div className="p-4 sm:p-6"><div className="flex items-start justify-between"><div><p className="label text-[8px] text-white/35">Analytics overview</p><h3 className="mt-2 text-lg font-semibold sm:text-2xl">Good morning, Alex.</h3></div><div className="h-8 w-8 rounded-full bg-[linear-gradient(135deg,#ff6b18,#b8f742)]"/></div>
          <div className="mt-7 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-accent-500 p-4 text-black"><p className="label text-[7px] opacity-60">Total revenue</p><p className="mt-5 text-2xl font-extrabold sm:text-3xl">$84.2k</p><p className="mt-2 text-[9px] font-bold">↗ 18.4% this month</p></div><div className="rounded-2xl border border-white/10 bg-white/[.04] p-4"><p className="label text-[7px] text-white/40">Active users</p><p className="mt-5 text-2xl font-extrabold sm:text-3xl">12,804</p><p className="mt-2 text-[9px] font-bold text-mint">+2,109 new</p></div></div>
          <div className="mt-3 rounded-2xl border border-white/10 bg-white/[.03] p-4"><div className="flex items-center justify-between"><p className="text-xs font-bold">Product growth</p><p className="font-mono text-[8px] text-white/40">LAST 6 MONTHS</p></div><div className="mt-5 flex h-20 items-end gap-2">{[34,48,42,67,57,88,72,96,84,100,91,108].map((h,i) => <span key={i} className={`pulse-line flex-1 rounded-t-sm ${i > 8 ? 'bg-mint' : 'bg-white/15'}`} style={{height:`${h/1.2}%`, animationDelay:`${i*80}ms`}} />)}</div></div>
        </div>
      </div>
    </div>
    <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#f4f2ea] px-4 py-3 text-surface-950 shadow-xl sm:-left-8"><span className="grid h-8 w-8 place-items-center rounded-full bg-mint"><Check className="h-4 w-4"/></span><div><p className="text-[10px] font-extrabold">LAUNCH COMPLETE</p><p className="text-[9px] text-black/50">Performance score: 98</p></div></div>
  </div>;
}

export function Hero() {
  return <section id="top" className="relative border-b border-white/10 pt-28 sm:pt-36 lg:min-h-[800px] lg:pt-40">
    <div className="absolute left-[8%] top-28 h-24 w-px bg-gradient-to-b from-accent-500 to-transparent" aria-hidden="true" />
    <Container><div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-center gap-16 pb-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-8 lg:pb-28">
      <div className="min-w-0"><div className="mb-8 flex items-center gap-3"><span className="h-2 w-2 shrink-0 rounded-full bg-mint shadow-[0_0_16px_#b8f742]"/><p className="label text-[9px] text-[#a5a79f] sm:text-[10px]">Independent digital product studio</p></div>
        <h1 className="display-text max-w-[760px] text-[clamp(3rem,8.2vw,7.7rem)] font-semibold">Make your next<br/><span className="text-accent-500">big move count.</span></h1>
        <p className="mt-8 max-w-xl text-base leading-7 text-[#aaaca3] sm:text-lg">We help ambitious businesses turn bold ideas into digital products that attract customers, streamline work, and create room to grow—with strategy, design, and engineering under one roof.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button size="lg" onClick={() => document.querySelector('#portfolio')?.scrollIntoView()}>Explore our work <ArrowUpRight className="h-4 w-4"/></Button><Button size="lg" variant="secondary" onClick={() => document.querySelector('#contact')?.scrollIntoView()}>Tell us your idea</Button></div>
      </div><ProductPanel />
    </div></Container>
    <div className="border-t border-white/10"><Container><div className="grid grid-cols-2 divide-x divide-white/10 sm:grid-cols-4"><div className="col-span-2 flex items-center gap-3 py-5 sm:col-span-1"><ArrowDown className="h-4 w-4 text-accent-500"/><span className="label text-[9px] text-white/50">Scroll to discover</span></div>{[['2','Years building'],['5','Products shipped'],['100%','Client retention']].map(([value,label]) => <div key={label} className="px-4 py-5 sm:px-6"><p className="text-xl font-bold text-[#f4f2ea]">{value}</p><p className="mt-1 text-[10px] text-white/40">{label}</p></div>)}</div></Container></div>
  </section>;
}
