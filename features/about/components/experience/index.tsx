type ExperienceItem = {
  company: string;
  description?: string;
  period: string;
  role: string;
};

const experiences: ExperienceItem[] = [
  {
    company: 'Topaz',
    description:
      'Atuação na iniciativa de crédito do Banco do Povo, hoje presente em mais de 80% do estado de São Paulo.',
    period: 'Março 2025 — Atual',
    role: 'Desenvolvedora Front-End Pleno',
  },
  {
    company: 'Vibezz',
    description:
      'Desenvolvimento e manutenção de Plataformas usada por cinemas de todo o Brasil, ampliando o acesso a filmes e iniciativas culturais.',
    period: 'Junho 2023 — Março 2025',
    role: 'Desenvolvedora Front-End Pleno',
  },
  {
    company: 'Adventures.inc',
    description:
      'Atuação no primeiro ano da BrandLovrs (hoje Creator Ads), plataforma de publicidade que conecta marcas e criadores de conteúdo, hoje com mais de 200 mil criadores e 300 marcas cadastradas.',
    period: 'Abril 2021 — Abril 2023',
    role: 'Desenvolvedora Front-End',
  },
];

export default function Experience() {
  return (
    <section className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 px-6 py-20 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="font-sans text-sm font-medium text-white/70 italic">
          Experiência
        </p>

        <h2 className="mt-2 font-sans text-4xl font-extrabold tracking-[-0.03em] text-white uppercase sm:text-5xl">
          Minha trajetória
        </h2>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((item) => (
            <li
              key={`${item.period}-${item.role}`}
              className="border-t border-white/30 pt-4"
            >
              <p className="text-xs tracking-[0.15em] text-white/70 uppercase">
                {item.period}
              </p>

              <p className="mt-2 text-lg font-bold text-white">{item.role}</p>

              <p className="text-sm text-white/80">{item.company}</p>

              {item.description && (
                <p className="mt-3 text-sm text-white/70">{item.description}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
