import { HiOutlineDownload } from 'react-icons/hi';

import { Button, SectionTitle } from '@/shared/components';
import { experiences } from '@/shared/data/profile';

export default function Experience() {
  return (
    <section className="mt-24 w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 px-6 py-14 sm:px-12 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionTitle
            inverted
            eyebrow="Experiência"
            title="Minha trajetória"
          />

          <p className="mt-6 max-w-sm text-sm text-white/90">
            5 anos construindo produtos digitais para o setor bancário,
            entretenimento e marketing de influência.
          </p>

          <div className="mt-8">
            <Button
              href="/cv.pdf"
              rightIcon={<HiOutlineDownload />}
              gtmEvent={{
                cta_location: 'about_experience',
                event: 'cv_download',
              }}
            >
              Baixar currículo
            </Button>
          </div>
        </div>

        <ol className="flex flex-col gap-10">
          {experiences.map((item) => (
            <li key={item.company} className="border-t border-white/30 pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="text-xs font-semibold tracking-[0.15em] text-white/80 uppercase">
                  {item.period}
                </p>

                <p className="text-sm font-medium text-white">{item.company}</p>
              </div>

              <p className="mt-2 font-sans text-xl font-extrabold text-white uppercase sm:text-2xl">
                {item.role}
              </p>

              <p className="mt-3 text-sm text-white/90">{item.summary}</p>

              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/80 marker:text-white/50">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
