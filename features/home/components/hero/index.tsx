/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import {
  HiOutlineArrowRight,
  HiOutlineMail,
  HiOutlinePhone,
} from 'react-icons/hi';

import { Button } from '@/shared/components';
import { profile } from '@/shared/data/profile';

const stack = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Micro Frontends',
  'AWS',
];

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
      <div className="relative">
        <div className="relative before:absolute before:-top-10 before:-left-10 before:z-0 before:h-40 before:w-40 before:bg-[url('/img/vector.png')] before:bg-contain before:bg-center before:bg-no-repeat before:content-['']">
          <h1 className="relative z-10 max-w-5xl font-sans text-[3.25rem] leading-[0.86] font-light tracking-[-0.06em] text-black uppercase sm:text-[5rem] md:text-7xl">
            <span className="block">Meu nome é</span>

            <span className="block font-extrabold">Isabela M.</span>

            <span className="block font-extrabold">Ribeiro...</span>
          </h1>

          <p className="relative z-10 mt-8 max-w-md font-sans text-sm font-medium text-black italic sm:mt-10 sm:text-base">
            <strong className="font-extrabold">{profile.role}</strong> em São
            Paulo, Brasil
          </p>

          <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3">
            <Button
              href="/contato"
              rightIcon={<HiOutlineArrowRight />}
              gtmEvent={{ cta_location: 'home_hero', event: 'cta_contact' }}
            >
              Vamos conversar
            </Button>

            <Link
              href="/sobre"
              className="rounded-full border border-black/15 px-6 py-3 text-sm font-medium text-black transition-all duration-300 hover:-translate-y-1 hover:border-black/40"
            >
              Sobre mim
            </Link>
          </div>

          <div className="relative z-10 mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-black/70">
            <a
              href={profile.phoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-black"
            >
              <HiOutlinePhone className="text-lg" />
              {profile.phone}
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-black"
            >
              <HiOutlineMail className="text-lg" />
              {profile.email}
            </a>
          </div>

          <ul className="relative z-10 mt-12 flex flex-wrap gap-x-6 gap-y-2 text-xs tracking-[0.15em] text-black/40 uppercase">
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
        <div
          aria-hidden="true"
          className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-orange-400/70 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-purple-500/60 blur-3xl"
        />

        <div className="relative overflow-hidden rounded-[2.5rem]">
          <img
            src="/img/hero.png"
            alt="Ilustração de um notebook com código na tela"
            className="block w-full"
          />
        </div>
      </div>
    </section>
  );
}
