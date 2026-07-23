import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        centered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-4 font-display text-4xl font-light leading-tight text-foreground sm:text-5xl">
        {title}
      </h2>
      <div
        className={cn("rule-gold mt-7 w-24", centered && "mx-auto")}
        aria-hidden="true"
      />
      {body ? (
        <p className="mt-7 text-base leading-relaxed text-muted-foreground">
          {body}
        </p>
      ) : null}
    </div>
  );
}
