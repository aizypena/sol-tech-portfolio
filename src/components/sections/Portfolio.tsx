import { Orbit, ArrowUpRight } from 'lucide-react';
import { useCallback, useEffect, useRef } from 'react';
import { Section } from '../ui/Section';
import { projects } from '../../data/projects';

export function Portfolio() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  const updateCardAngles = useCallback(() => {
    if (animationFrameRef.current !== null) return;

    animationFrameRef.current = window.requestAnimationFrame(() => {
      animationFrameRef.current = null;
      const gallery = galleryRef.current;
      if (!gallery) return;

      const cards = Array.from(gallery.children) as HTMLElement[];
      if (window.matchMedia('(min-width: 768px)').matches) {
        cards.forEach((card) => {
          card.style.transform = '';
        });
        return;
      }

      const galleryCenter = gallery.scrollLeft + gallery.clientWidth / 2;
      const radius = gallery.clientWidth * 1.05;
      const transforms = cards.map((card) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const position = (cardCenter - galleryCenter) / radius;
        const angle = Math.max(-30, Math.min(30, position * 30));
        const depth = Math.abs(angle) * 1.25;
        const scale = 1 - Math.abs(angle) / 480;
        return `rotateY(${angle}deg) translateZ(-${depth}px) scale(${scale})`;
      });
      cards.forEach((card, index) => {
        card.style.transform = transforms[index];
      });
    });
  }, []);

  useEffect(() => {
    updateCardAngles();
    window.addEventListener('resize', updateCardAngles);
    return () => {
      window.removeEventListener('resize', updateCardAngles);
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [updateCardAngles]);

  return (
    <Section id="portfolio" className="bg-[#f4f2ea] text-surface-950">
      <div className="mb-12 border-b border-black/10 pb-10 sm:mb-16 sm:pb-12">
        <div className="mb-8 flex items-center justify-between gap-4">
          <p className="label text-[10px] text-accent-600">02 — Work that works</p>
          <span className="label text-[9px] text-[#565950]">Selected projects / 2024—2026</span>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-12">
          <h2 className="display-text max-w-4xl text-[clamp(2.8rem,6.8vw,6rem)] font-semibold">
            Built for the<br /><span className="text-accent-600">real world.</span>
          </h2>
          <p className="max-w-xl pb-2 text-base leading-7 text-[#565950] sm:text-lg">
            Digital products and experiences made to solve real problems, serve people, and help businesses move forward.
          </p>
        </div>
      </div>
      <div className="mb-4 flex items-center justify-between text-[#565950] md:hidden">
        <span className="label text-[9px]">Swipe to orbit</span>
        <Orbit className="h-4 w-4 text-accent-600" aria-hidden="true" />
      </div>
      <div
        ref={galleryRef}
        onScroll={updateCardAngles}
        role="region"
        aria-label="Selected work projects"
        tabIndex={0}
        className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-6 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-600 [perspective:1100px] [transform-style:preserve-3d] md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-12 md:overflow-visible md:pb-0 md:[perspective:none] lg:gap-x-8 lg:gap-y-16"
      >
        {projects.map((project, index) => (
          <article
            key={project.id}
            style={{ transformOrigin: 'center center', backfaceVisibility: 'hidden' }}
            className={`w-[82vw] max-w-[420px] shrink-0 snap-center [will-change:transform] md:w-auto md:max-w-none md:shrink md:transform-none md:[will-change:auto] ${index === 0 ? 'md:col-span-2' : ''}`}
          >
            <div className={`group relative isolate overflow-hidden rounded-[22px] bg-[#c7c5bb] ${index === 0 ? 'aspect-[4/3] md:aspect-[16/8]' : 'aspect-[4/3]'}`}>
              <img
                src={project.image}
                alt={`${project.title} project preview`}
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
              <span className="absolute left-4 top-4 rounded-full bg-[#090a08]/75 px-3 py-2 font-mono text-[9px] text-white backdrop-blur-sm">
                PROJECT / {String(index + 1).padStart(2, '0')}
              </span>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.title}`}
                  className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-[#f4f2ea] text-surface-950 transition-all duration-300 hover:rotate-45 hover:bg-mint"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="mt-5 flex items-start justify-between gap-5">
              <div className="min-w-0">
                <p className="font-mono text-[9px] uppercase tracking-wider text-[#77796f]">
                  {project.techTags.slice(0, 3).join(' / ')}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-[-.04em] sm:text-3xl">{project.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#565950]">{project.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
