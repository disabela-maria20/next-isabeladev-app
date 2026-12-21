import type { Metadata } from 'next';
import Link from 'next/link';
import { HiOutlineArrowRight } from 'react-icons/hi';

import { SectionTitle } from '@/shared/components';
import { profile } from '@/shared/data/profile';

export const metadata: Metadata = {
  description: 'Artigos de Isabela M. Ribeiro sobre desenvolvimento Front-End.',
  title: 'Blog | Isabela M. Ribeiro',
};

const upcomingTopics = [
  'Micro frontends com Single-SPA na prática',
  'Componentes reutilizáveis em React e TypeScript',
  'Next.js para sites de alto tráfego',
];

export default function pageBlog() {
  return (
    <section className="w-full" data-track-location="blog">
      <SectionTitle as="h1" eyebrow="Blog" title="Leia meu blog" />

      <p className="mt-6 max-w-xl text-sm text-black/70">
        Os primeiros artigos estão sendo escritos. Em breve, por aqui:
      </p>

      <ul className="mt-10 grid gap-8 md:grid-cols-3">
        {upcomingTopics.map((topic, index) => (
          <li key={topic}>
            <div
              aria-hidden="true"
              className="flex aspect-[4/3] items-end rounded-2xl bg-black/5 p-5"
            >
              <span className="font-sans text-5xl font-extrabold text-black/10">
                0{index + 1}
              </span>
            </div>

            <p className="mt-4 text-xs tracking-[0.12em] text-black/50 uppercase">
              Em breve
            </p>

            <p className="mt-1 border-b border-black/10 pb-4 font-bold text-black">
              {topic}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-wrap items-center gap-4 text-sm text-black/70">
        <span>Enquanto isso, acompanhe pelo</span>
        <Link
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 font-medium text-white transition-all duration-300 hover:-translate-y-1"
        >
          LinkedIn <HiOutlineArrowRight />
        </Link>
      </div>
    </section>
  );
}
