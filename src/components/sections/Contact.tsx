import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Section } from '../ui/Section';
import { contactInfo } from '../../data/contact';

export function Contact() {
  return (
    <Section id="contact" className="relative">
      <div className="absolute right-[-8rem] top-[-5rem] h-80 w-80 rounded-full bg-mint/10 blur-[100px]" />
      <div className="grid gap-12 lg:grid-cols-[1fr_.8fr] lg:items-center lg:gap-24">
        <div>
          <p className="label text-[10px] text-accent-400">05 — Let’s talk</p>
          <h2 className="display-text mt-6 text-[clamp(3.4rem,7vw,6.7rem)] font-semibold">
            Ready to move<br /><span className="text-mint">your business forward?</span>
          </h2>
          <p className="mt-7 max-w-lg leading-7 text-[#94978e]">
            Tell us what you’re working toward. We’ll talk through your goals and explore how the right digital product can help you get there.
          </p>
        </div>

        <div className="rounded-[24px] border border-white/12 bg-white/[.025] p-6 sm:p-8">
          <p className="label text-[9px] text-white/45">A good first step</p>
          <h3 className="mt-3 text-2xl font-semibold">Start with a conversation.</h3>
          <p className="mt-3 text-sm leading-6 text-[#94978e]">No forms to fill out. Send us an email and tell us a little about your idea.</p>
          <a
            href={`mailto:${contactInfo.email}?subject=Let's%20talk%20about%20a%20project`}
            className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-accent-500 px-5 text-sm font-bold text-black transition-colors hover:bg-mint"
          >
            <Mail className="h-4 w-4" /> Email us <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href={`mailto:${contactInfo.email}`} className="mt-5 block text-sm text-white/75 transition-colors hover:text-mint">{contactInfo.email}</a>
          <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
            <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-mint">
              <Phone className="h-4 w-4 text-accent-400" /> {contactInfo.phone}
            </a>
            <p className="flex items-center gap-3 text-sm text-white/60">
              <MapPin className="h-4 w-4 text-accent-400" /> {contactInfo.location}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
