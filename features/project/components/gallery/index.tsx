import { HiOutlineArrowUpRight } from 'react-icons/hi2';

import { SectionTitle } from '@/shared/components';

type PortfolioItem = {
  id: number;
  image: string;
  link: string;
  name: string;
  technology: string;
  type: 'personal' | 'professional';
};

const portfolioItems: PortfolioItem[] = [
  {
    id: 0,
    image: '/img/vida-plano.png',
    link: 'https://vidaplano.com.br/',
    name: 'Vida Plano',
    technology: 'Next.js',
    type: 'professional',
  },
  {
    id: 1,
    image: '/img/imax.png',
    link: 'http://54.224.118.78/',
    name: 'IMAX',
    technology: 'Laravel',
    type: 'professional',
  },
  {
    id: 2,
    image: '/img/memorial.png',
    link: 'https://memorialeternamentefiel.com.br/',
    name: 'Memorial Eternamente Fiel',
    technology: 'Next.js',
    type: 'professional',
  },
  {
    id: 3,
    image: '/img/via-apia.png',
    link: 'https://cestasviaapia.com.br/',
    name: 'Via Apia',
    technology: 'WordPress',
    type: 'professional',
  },
  {
    id: 4,
    image: '/img/vibezz.png',
    link: 'https://vibezz.com/',
    name: 'Vibezz',
    technology: 'Next.js',
    type: 'professional',
  },
  {
    id: 5,
    image: '/img/diamond-films.png',
    link: 'https://diamondfilms.com.br/',
    name: 'Diamond Films',
    technology: 'Next.js',
    type: 'professional',
  },
  {
    id: 6,
    image: '/img/cine-3.png',
    link: 'https://www.cine3.com.br/',
    name: 'Cine 3',
    technology: 'Laravel',
    type: 'professional',
  },
  {
    id: 7,
    image: '/img/apas-next.png',
    link: 'https://eventonsg.com.br/',
    name: 'Apas Next',
    technology: 'Next.js',
    type: 'professional',
  },
  {
    id: 8,
    image: '/img/amabank.png',
    link: 'https://react-amabank-lp.vercel.app/',
    name: 'Amabank 2021',
    technology: 'React',
    type: 'professional',
  },
  {
    id: 9,
    image: '/img/partners.png',
    link: 'https://react-partners-lp.vercel.app/',
    name: 'Partners 2021-2022',
    technology: 'Next.js',
    type: 'professional',
  },
  {
    id: 10,
    image: '/img/adventures.png',
    link: 'https://web.archive.org/web/20220329184116/https://adventures.inc/en/',
    name: 'Adventures 2021-2022',
    technology: 'Next.js',
    type: 'professional',
  },
  {
    id: 11,
    image: '/img/experimentador-natal.png',
    link: 'https://www.experimentador.com.br/cases/pacorabanne-natal',
    name: 'Experimentador Natal',
    technology: 'Next.js',
    type: 'professional',
  },
  {
    id: 12,
    image: '/img/experimentador-phantom.png',
    link: 'https://next-experimentador-phantom-lp.vercel.app/pacorabanne',
    name: 'Experimentador Phantom',
    technology: 'Next.js',
    type: 'professional',
  },
];

export default function Gallery() {
  return (
    <section className="mt-24 w-full" data-track-location="projects_gallery">
      <SectionTitle eyebrow="Portfólio" title="Outros trabalhos" />

      <ul className="mt-10 grid border-t border-black/10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
        {portfolioItems.map((item) => (
          <li key={item.id} className="border-b border-black/10">
            <a
              className="group flex items-center justify-between gap-4 py-5"
              data-track-project={item.name}
              href={item.link}
              rel="noreferrer"
              target="_blank"
            >
              <span>
                <span className="block font-bold text-black">{item.name}</span>
                <span className="mt-1 block text-xs tracking-[0.12em] text-black/50 uppercase">
                  {item.technology}
                </span>
              </span>

              <HiOutlineArrowUpRight
                aria-hidden="true"
                className="shrink-0 text-xl text-black/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-600"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
