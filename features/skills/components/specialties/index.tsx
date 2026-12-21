'use client';

import { useState } from 'react';
import { HiMinus, HiPlus } from 'react-icons/hi';

import { SectionTitle } from '@/shared/components';
import { skills } from '@/shared/data/profile';
import { trackEvent } from '@/shared/utils/gtm';

export default function Specialties() {
  const [openIndex, setOpenIndex] = useState<null | number>(0);

  const toggleGroup = (index: number) => {
    const isOpen = openIndex === index;

    if (!isOpen) {
      trackEvent({ event: 'skill_open', skill_name: skills[index].title });
    }

    setOpenIndex(isOpen ? null : index);
  };

  return (
    <section className="w-full">
      <SectionTitle
        as="h1"
        eyebrow="Habilidades"
        title="Minhas especialidades"
      />

      <ul className="mt-12 border-t border-black/10">
        {skills.map((group, index) => {
          const isOpen = openIndex === index;
          const panelId = `skill-panel-${index}`;

          return (
            <li key={group.title} className="border-b border-black/10">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleGroup(index)}
                className="relative grid w-full cursor-pointer items-center gap-4 py-7 pr-8 text-left md:grid-cols-[0.9fr_1.1fr_auto] md:gap-10 md:pr-0"
              >
                <span
                  className={`flex items-center gap-3 font-sans text-lg font-extrabold tracking-[-0.01em] uppercase transition-colors sm:text-xl ${
                    isOpen ? 'text-purple-600' : 'text-black'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      isOpen ? 'bg-purple-600' : 'bg-black'
                    }`}
                  />
                  {group.title}
                </span>

                <span className="hidden text-sm text-black/60 md:block">
                  {group.description}
                </span>

                <span className="absolute top-1/2 right-0 -translate-y-1/2 md:static md:translate-y-0 md:justify-self-end">
                  {isOpen ? <HiMinus size={20} /> : <HiPlus size={20} />}
                </span>
              </button>

              <div
                id={panelId}
                hidden={!isOpen}
                className="pb-8 md:ml-[calc(45%-1rem)]"
              >
                <p className="mb-4 text-sm text-black/60 md:hidden">
                  {group.description}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-black/15 px-4 py-1.5 text-sm text-black/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
