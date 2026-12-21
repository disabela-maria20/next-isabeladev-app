'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail, HiOutlineMenu, HiOutlineX } from 'react-icons/hi';

import { profile } from '@/shared/data/profile';

const socialLinks = [
  { href: profile.github, icon: FaGithub, label: 'GitHub' },
  { href: profile.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
  { href: `mailto:${profile.email}`, icon: HiOutlineMail, label: 'E-mail' },
];

const navigation = [
  {
    href: '/',
    label: 'Início',
  },
  {
    href: '/sobre',
    label: 'Sobre mim',
  },
  {
    href: '/especialidades',
    label: 'Especialidades',
  },
  {
    href: '/projetos',
    label: 'Projetos',
  },
  {
    href: '/blog',
    label: 'Blog',
  },
  {
    href: '/contato',
    label: 'Contato',
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {!isMenuOpen && (
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Abrir menu"
          className="fixed right-3 bottom-3 z-50 rounded-xl bg-mauve-950 p-3 text-2xl text-white transition hover:scale-105 lg:hidden"
        >
          <HiOutlineMenu />
        </button>
      )}

      <div
        data-testid="menu-overlay"
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-500 lg:hidden ${
          isMenuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        data-testid="sidebar"
        data-track-location="sidebar"
        className={`fixed top-0 left-0 z-50 h-dvh w-[85vw] max-w-sm p-3 text-white transition-transform duration-500 ease-in-out lg:sticky lg:top-0 lg:h-dvh lg:w-full lg:max-w-none lg:translate-x-0 lg:self-start lg:p-0 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="relative flex h-full flex-col overflow-y-auto rounded-2xl bg-mauve-950 px-6 py-8 sm:px-11 sm:py-12 lg:min-h-0 lg:rounded-none lg:px-11 lg:py-14">
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Fechar menu"
            className="absolute top-4 right-4 rounded-xl p-3 text-2xl text-white transition hover:rotate-90 hover:bg-white/10 lg:hidden"
          >
            <HiOutlineX />
          </button>

          <header>
            <Link
              href="/"
              onClick={closeMenu}
              className="group inline-block font-serif text-3xl leading-9 font-extrabold tracking-tight"
            >
              <span className="transition-opacity duration-300 group-hover:opacity-70">
                Isabela M.
                <br />
                Ribeiro
              </span>
            </Link>
          </header>

          <nav aria-label="Navegação principal" className="mt-10 lg:mt-24">
            <ul className="flex flex-col gap-6">
              {navigation.map((item, index) => {
                const isActive = pathname === item.href;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      data-track-menu={item.label}
                      onClick={closeMenu}
                      className={`group flex items-center gap-3 text-base font-medium transition-all duration-300 ${
                        isActive
                          ? 'translate-x-2 text-white'
                          : 'text-white/50 hover:translate-x-2 hover:text-white'
                      }`}
                    >
                      <span
                        className={`h-px bg-current transition-all duration-300 ${
                          isActive ? 'w-6' : 'w-0 group-hover:w-6'
                        }`}
                      />

                      <span>
                        <span className="mr-2 text-[10px] opacity-40">
                          0{index + 1}
                        </span>

                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <footer className="mt-auto pt-10">
            <ul className="mb-6 flex gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white hover:text-mauve-950"
                  >
                    <Icon className="text-base" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/10 pt-6">
              <p className="font-sans text-xs text-white/50">{profile.role}</p>

              <p className="mt-1 text-xs text-white/30">
                © {new Date().getFullYear()}
              </p>
            </div>
          </footer>
        </div>
      </aside>
    </>
  );
}
