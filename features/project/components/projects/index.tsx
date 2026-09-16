'use client';

import { useState } from 'react';
import { HiMinus, HiPlus } from 'react-icons/hi';

type ProjectItem = {
  company: string;
  description: string;
  detail: string;
  period: string;
  stack: string[];
  title: string;
};

const projects: ProjectItem[] = [
  {
    company: 'Topaz',
    description:
      'Iniciativa de crédito do Banco do Povo Paulista, programa do governo de SP hoje presente em mais de 80% dos municípios do estado.',
    detail:
      'Atuação no desenvolvimento Front-End da plataforma, contribuindo com arquitetura de micro frontends (Single-SPA), componentes reutilizáveis e integração com APIs REST — com foco em estabilidade e qualidade das entregas.',
    period: 'Março 2025 — Atual',
    stack: ['React.js', 'TypeScript', 'Single-SPA', 'APIs REST'],
    title: 'Banco do Povo Paulista',
  },
];

export default function Projects() {
  const [openIndex, setOpenIndex] = useState<null | number>(0);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-16">
      <p className="font-sans text-sm font-medium text-black/60 italic">
        Case em destaque
      </p>

      <h2 className="mt-2 font-sans text-4xl font-extrabold tracking-[-0.03em] text-black uppercase sm:text-5xl">
        Impacto real
      </h2>

      <ul className="mt-10 divide-y divide-black/10 border-t border-black/10">
        {projects.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <li key={item.title} className="py-8">
              <button
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-8 text-left"
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />

                  <div>
                    <p className="font-sans text-xl font-extrabold tracking-[-0.01em] text-black uppercase sm:text-2xl">
                      {item.title}
                    </p>

                    <p className="mt-1 text-sm text-black/50">
                      {item.company} · {item.period}
                    </p>
                  </div>
                </div>

                <span className="mt-1 shrink-0 text-black/70">
                  {isOpen ? <HiMinus size={20} /> : <HiPlus size={20} />}
                </span>
              </button>

              <p className="mt-4 max-w-2xl pl-5 text-sm text-black/70">
                {item.description}
              </p>

              {isOpen && (
                <div className="mt-4 max-w-2xl pl-5">
                  <p className="text-sm text-black/70">{item.detail}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-black/15 px-3 py-1 text-xs text-black/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
