import type { Metadata } from 'next';

import { SectionTitle } from '@/shared/components';
import { profile } from '@/shared/data/profile';

export const metadata: Metadata = {
  description:
    'Entre em contato com Isabela M. Ribeiro, Desenvolvedora Front-End.',
  title: 'Contato | Isabela M. Ribeiro',
};

const socialLinks = [
  { href: profile.linkedin, label: 'LinkedIn' },
  { href: profile.github, label: 'GitHub' },
  { href: '/cv.pdf', label: 'Currículo' },
];

export default function pageContact() {
  return (
    <section className="w-full" data-track-location="contact">
      <div>
        <SectionTitle as="h1" eyebrow="Contato" title="Fale comigo" />

        <p className="mt-6 max-w-sm text-sm text-black/70">
          Aberta a novas oportunidades e projetos Front-End. {profile.location}.
        </p>

        <div className="mt-10 space-y-2">
          <a
            href={profile.phoneHref}
            className="block font-sans text-2xl font-bold text-black transition-colors hover:text-purple-600"
          >
            {profile.phone}
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="block font-sans text-lg font-bold break-all text-black transition-colors hover:text-purple-600 sm:text-2xl"
          >
            {profile.email}
          </a>
        </div>

        <ul className="mt-10 flex flex-wrap gap-6 text-xs font-semibold tracking-[0.12em] uppercase">
          {socialLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="border-b border-black pb-1 text-black transition-colors hover:border-purple-600 hover:text-purple-600"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
