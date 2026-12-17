const numbers = [
  {
    label: 'dos municípios paulistas atendidos pelo Banco do Povo Paulista',
    value: '80%+',
  },
  {
    label: 'criadores de conteúdo na BrandLovrs, hoje Creator Ads',
    value: '200 mil+',
  },
  {
    label: 'marcas cadastradas na mesma plataforma',
    value: '300+',
  },
];

export default function Impact() {
  return (
    <section className="mt-24 w-full rounded-[2rem] bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 px-6 py-14 text-center sm:px-12">
      <p className="font-sans text-sm font-medium text-white/80 italic">
        Impacto
      </p>

      <h2 className="mt-2 font-sans text-4xl font-extrabold tracking-[-0.03em] text-white uppercase sm:text-5xl">
        Projetos de grande alcance
      </h2>

      <ul className="mt-12 grid gap-10 sm:grid-cols-3">
        {numbers.map((item) => (
          <li key={item.value}>
            <p className="font-sans text-5xl font-extrabold text-white">
              {item.value}
            </p>

            <p className="mx-auto mt-3 max-w-[14rem] text-sm text-white/90">
              {item.label}
            </p>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-12 max-w-2xl border-t border-white/30 pt-6 text-sm text-white/90 italic">
        Também desenvolvi sites para redes como Cinemark e IMAX e campanhas com
        a Diamond Films.
      </p>
    </section>
  );
}
