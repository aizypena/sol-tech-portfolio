import { ArrowUpRight } from 'lucide-react';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { projects } from '../../data/projects';

export function Portfolio() {
  return (
    <Section id="portfolio" className="bg-[#efede5] text-surface-950">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading
          surface="light"
          eyebrow="02 - Selected work"
          title="Built to move the needle."
          subtitle="A selection of platforms and experiences shaped around real business outcomes."
        />
        <span className="label mb-16 hidden text-[9px] text-[#565950] sm:block">Selected / 2024-2026</span>
      </div>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        {projects.map((project, index) => (
          <article key={project.id} className={index === 0 ? 'md:col-span-2' : ''}>
            <div className={`group relative overflow-hidden rounded-[22px] bg-[#c7c5bb] ${index === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
              <img
                src={project.image}
                alt={`${project.title} project preview`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              {project.socials && (
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {project.socials.facebook && (
                    <a href={project.socials.facebook} target="_blank" rel="noreferrer" aria-label="BlockHub on Facebook" className="rounded-full bg-surface-950 px-3 py-2 text-[9px] font-bold text-white transition hover:bg-accent-500 hover:text-black">Facebook</a>
                  )}
                  {project.socials.x && (
                    <a href={project.socials.x} target="_blank" rel="noreferrer" aria-label="BlockHub on X" className="rounded-full bg-surface-950 px-3 py-2 text-[9px] font-bold text-white transition hover:bg-accent-500 hover:text-black">X</a>
                  )}
                  {project.socials.youtube && (
                    <a href={project.socials.youtube} target="_blank" rel="noreferrer" aria-label="BlockHub on YouTube" className="rounded-full bg-surface-950 px-3 py-2 text-[9px] font-bold text-white transition hover:bg-accent-500 hover:text-black">YouTube</a>
                  )}
                </div>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.title}`}
                  className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-surface-950 text-white transition-transform duration-300 hover:rotate-45"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
            <div className="mt-5 flex items-start justify-between gap-5">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-black/45">
                  {project.techTags.slice(0, 3).join(' / ')}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-[-.04em] sm:text-3xl">{project.title}</h3>
              </div>
              <p className="hidden max-w-xs text-sm leading-6 text-black/55 lg:block">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
