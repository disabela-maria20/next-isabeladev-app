/* eslint-disable @next/next/no-img-element */
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  HiOutlineDownload,
  HiOutlineLocationMarker,
  HiOutlineMail,
  HiOutlinePhone,
} from 'react-icons/hi';

import { Button, SectionTitle } from '@/shared/components';
import { profile } from '@/shared/data/profile';

const contactInfo = [
  { href: profile.phoneHref, icon: HiOutlinePhone, label: profile.phone },
  {
    href: `mailto:${profile.email}`,
    icon: HiOutlineMail,
    label: profile.email,
  },
  { href: profile.github, icon: FaGithub, label: 'disabela-maria20' },
  { href: profile.linkedin, icon: FaLinkedin, label: 'isabela-maria-ribeiro' },
];

const stats = [
  { label: 'anos de experiência', value: '5+' },
  { label: 'empresas de tecnologia', value: '3' },
];

export default function Intro() {
  return (
    <section className="w-full">
      <SectionTitle as="h1" eyebrow="Prazer em te conhecer" title="Sobre mim" />

      <div className="mt-12 grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* FOTO */}
        <div className="text-center">
          <div className="relative mx-auto aspect-square w-full max-w-xs">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400"
            />

            <img
              src="/img/hero.png"
              alt=""
              className="relative h-full w-full rounded-full object-cover object-top"
            />
          </div>

          <p className="mt-8 font-sans text-2xl font-extrabold text-purple-600 uppercase">
            {profile.name}
          </p>

          <p className="mt-1 text-sm text-black/70 italic">
            <strong className="font-bold">{profile.role}</strong> em São Paulo
          </p>

          <div className="mt-6 flex justify-center">
            <Button
              href="/cv.pdf"
              variant="secondary"
              rightIcon={<HiOutlineDownload />}
              gtmEvent={{ cta_location: 'about_intro', event: 'cv_download' }}
            >
              Baixar currículo
            </Button>
          </div>
        </div>

        {/* CONTEÚDO */}
        <div>
          <ul className="grid gap-4 text-sm text-black/70 sm:grid-cols-2">
            {contactInfo.map(({ href, icon: Icon, label }) => (
              <li key={href}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-black"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/5">
                    <Icon className="text-base" />
                  </span>
                  {label}
                </a>
              </li>
            ))}

            <li className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/5">
                <HiOutlineLocationMarker className="text-base" />
              </span>
              {profile.location}
            </li>
          </ul>

          <div className="mt-10 grid gap-8 border-t border-black/10 pt-10 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-4">
                <span className="font-sans text-5xl font-extrabold text-orange-500">
                  {stat.value}
                </span>
                <span className="max-w-[8rem] text-sm leading-tight font-semibold text-black uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <p className="text-sm text-black/70">
              Trabalho com <strong>React.js, Next.js, TypeScript</strong> e
              Vue.js, com Node.js (BFF) e AWS para integrar e publicar
              as aplicações.
            </p>

            <p className="text-sm text-black/70">
              Perfil autônomo, colaborativo e orientado a resultados, com
              experiência em times ágeis e arquitetura de micro frontends.
            </p>
          </div>

          <blockquote className="mt-10 rounded-2xl bg-black px-8 py-6 font-sans text-base text-white italic">
            <span
              aria-hidden="true"
              className="mr-2 align-top font-serif text-3xl text-white/40"
            >
              &ldquo;
            </span>
            {profile.summary}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
