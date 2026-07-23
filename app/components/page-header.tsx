export default function PageHeader({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <header className="border-b border-border bg-ink-sheen pb-16 pt-36 lg:pb-24 lg:pt-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="eyebrow animate-fade-in">{eyebrow}</p>
        <h1 className="animate-fade-up delay-1 mt-5 font-display text-5xl font-light leading-tight text-cream lg:text-6xl">
          {title}
        </h1>
        <div className="rule-gold animate-fade-up delay-2 mt-8 w-24" aria-hidden="true" />
        {body ? (
          <p className="animate-fade-up delay-2 mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
            {body}
          </p>
        ) : null}
      </div>
    </header>
  );
}
