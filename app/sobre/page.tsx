import type { Metadata } from 'next';

import { Education, Experience, Intro } from '@/features/about';

export const metadata: Metadata = {
  description:
    'Sobre Isabela M. Ribeiro, Desenvolvedora Front-End Pleno com 5 anos de experiência em React.js, Next.js e TypeScript.',
  title: 'Sobre mim | Isabela M. Ribeiro',
};

export default function pageAbout() {
  return (
    <div className="w-full">
      <Intro />
      <Experience />
      <Education />
    </div>
  );
}
