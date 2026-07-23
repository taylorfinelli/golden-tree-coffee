import Link from "next/link";
import { brand } from "@/app/content/site";
import TreeMark from "./tree-mark";
import { cn } from "@/lib/utils";

export default function Logo({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${brand.name} ${brand.suffix} — home`}
      className={cn("group flex items-center gap-3", className)}
    >
      <TreeMark className="h-9 w-9 shrink-0 text-gold transition-colors duration-500 group-hover:text-gold-light" />
      <span className="flex flex-col leading-none">
        <span className="text-metallic font-sans text-[0.9rem] font-semibold uppercase tracking-[0.2em]">
          {brand.name}
        </span>
        <span className="mt-[0.3rem] text-[0.5rem] uppercase tracking-[0.45em] text-current opacity-55">
          {brand.suffix}
        </span>
      </span>
    </Link>
  );
}
