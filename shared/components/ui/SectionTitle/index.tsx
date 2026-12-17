type SectionTitleProps = {
  as?: 'h1' | 'h2';
  eyebrow: string;
  inverted?: boolean;
  title: string;
};

export default function SectionTitle({
  as: Heading = 'h2',
  eyebrow,
  inverted = false,
  title,
}: SectionTitleProps) {
  return (
    <header>
      <p
        className={`font-sans text-sm font-medium italic ${
          inverted ? 'text-white/80' : 'text-black/60'
        }`}
      >
        {eyebrow}
      </p>

      <Heading
        className={`mt-2 font-sans text-4xl font-extrabold tracking-[-0.03em] uppercase sm:text-5xl ${
          inverted ? 'text-white' : 'text-black'
        }`}
      >
        {title}
      </Heading>
    </header>
  );
}
