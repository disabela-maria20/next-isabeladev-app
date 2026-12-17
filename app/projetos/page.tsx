import type { Metadata } from 'next';

import { Gallery, Impact, Projects } from '@/features/project';

export const metadata: Metadata = {
  description:
    'Projetos de Isabela M. Ribeiro: Banco do Povo Paulista, Cinemark, IMAX, Diamond Films e BrandLovrs.',
  title: 'Projetos | Isabela M. Ribeiro',
};

export default function pageProjects() {
  return (
    <div className="w-full">
      <Projects />
      <Impact />
      <Gallery />
    </div>
  );
}
