import { HiOutlinePhotograph } from 'react-icons/hi';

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
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-16">
      <p className="font-sans text-sm font-medium text-black/60 italic">
        Portfólio
      </p>

      <h2 className="mt-2 font-sans text-4xl font-extrabold tracking-[-0.03em] text-black uppercase sm:text-5xl">
        Projetos realizados
      </h2>

      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioItems.map((item) => (
          <li key={item.id}>
            <a
              className="group block"
              href={item.link}
              rel="noreferrer"
              target="_blank"
            >
              <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-black/5 to-black/10 transition-colors group-hover:from-black/10 group-hover:to-black/15">
                {/* TODO: troque pelo screenshot real em {item.image} quando estiver disponível */}
                <HiOutlinePhotograph className="text-3xl text-black/30" />
              </div>

              <p className="mt-3 text-sm font-bold text-black">{item.name}</p>

              <span className="mt-1 inline-block rounded-full border border-black/15 px-3 py-1 text-xs text-black/60">
                {item.technology}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
