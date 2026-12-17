import { SectionTitle } from '@/shared/components';
import { caseStudies } from '@/shared/data/profile';

const accents = [
  'from-purple-500 to-pink-500',
  'from-pink-500 to-orange-400',
  'from-orange-400 to-purple-500',
  'from-purple-600 to-orange-400',
];

export default function Projects() {
  return (
    <section className="w-full">
      <SectionTitle as="h1" eyebrow="Trabalhos" title="Projetos recentes" />

      <ul className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {caseStudies.map((item, index) => (
          <li
            key={item.title}
            className="grid grid-cols-[1fr_1.1fr] items-center gap-6"
          >
            <div>
              <p className="text-xs font-medium text-black/50 italic">
                {item.company}
              </p>

              <p className="mt-2 font-sans text-2xl leading-tight font-extrabold text-black">
                {item.title}
              </p>

              <p className="mt-3 text-sm text-black/70">{item.description}</p>
            </div>

            <div
              className={`flex aspect-[4/3] flex-col justify-end rounded-2xl bg-gradient-to-br p-4 ${accents[index % accents.length]}`}
            >
              <ul className="flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
