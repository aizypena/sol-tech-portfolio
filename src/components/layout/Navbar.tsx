import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Container } from '../ui/Container';
import { navLinks } from '../../data/navLinks';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 12); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'border-b border-white/10 bg-surface-950/90 backdrop-blur-xl' : ''}`}>
    <Container><nav className="flex h-[72px] items-center justify-between" aria-label="Main navigation">
      <a href="#top" className="flex items-center gap-2.5 font-bold tracking-[-.04em] text-[#f4f2ea]" aria-label="Sol Tech home"><span className="grid h-7 w-7 place-items-center rounded-[9px] bg-accent-500 text-[11px] font-extrabold text-surface-950">S</span><span>SOL/TECH</span></a>
      <ul className="hidden items-center gap-7 lg:flex">{navLinks.slice(0, 4).map(link => <li key={link.href}><a className="label text-[10px] text-[#a5a79f] transition-colors hover:text-mint" href={link.href}>{link.label}</a></li>)}</ul>
      <a href="#contact" className="hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-[#f4f2ea] transition-colors hover:border-mint hover:text-mint lg:flex">Start a project <ArrowUpRight className="h-3.5 w-3.5" /></a>
      <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(v => !v)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 lg:hidden">{open ? <X /> : <Menu />}</button>
    </nav></Container>
    {open && <div className="border-t border-white/10 bg-surface-950 lg:hidden"><Container><ul className="py-5">{navLinks.map((link, i) => <li key={link.href} className="border-b border-white/10"><a href={link.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 text-xl font-semibold"><span>{link.label}</span><span className="font-mono text-xs text-accent-400">0{i + 1}</span></a></li>)}</ul></Container></div>}
  </header>;
}
