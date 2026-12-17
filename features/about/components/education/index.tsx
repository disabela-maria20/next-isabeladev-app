import { SectionTitle } from '@/shared/components';
import { education } from '@/shared/data/profile';

export default function Education() {
  return (
    <section className="mt-24 w-full">
      <SectionTitle eyebrow="Formação" title="Formação acadêmica" />

      <ul className="mt-10 grid gap-8 sm:grid-cols-2">
        {education.map((item) => (
          <li key={item.course} className="border-t border-black/15 pt-4">
            <p className="text-xs tracking-[0.15em] text-black/40 uppercase">
              {item.period}
            </p>

            <p className="mt-2 text-lg font-bold text-black">{item.course}</p>

            <p className="text-sm text-black/60">{item.institution}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
