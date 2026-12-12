interface FooterPillProps {
  text: string;
}

export function FooterPill({ text }: FooterPillProps) {
  return (
    <footer className="w-full rounded-full bg-obsidian/95 backdrop-blur-xl border border-light-on-primary/15 shadow-2xl px-gutter-md md:px-gutter-xl py-gutter-sm md:py-gutter-md flex items-center justify-center text-center">
      <p className="font-label text-label-sm md:text-label-lg text-dark-on-surface uppercase tracking-widest">
        {text}
      </p>
    </footer>
  );
}
