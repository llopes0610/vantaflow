import Link from "next/link";
import clsx from "clsx";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className,
}: Props) {
  const isExternal = href.startsWith("http");

  const base =
    "group relative inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold " +
    "transition duration-200 active:scale-[0.99] sm:w-auto " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 focus-visible:ring-offset-2";

  const primary =
    "text-white " +
    "bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 " +
    "shadow-[0_14px_35px_-18px_rgba(37,99,235,0.75)] " +
    "hover:shadow-[0_18px_45px_-18px_rgba(37,99,235,0.85)] " +
    "hover:-translate-y-[1px]";

  const secondary =
    "text-slate-900 " +
    "bg-white/70 backdrop-blur-xl " +
    "border border-slate-200/70 " +
    "shadow-[0_12px_28px_-20px_rgba(15,23,42,0.35)] " +
    "hover:bg-white/90 hover:-translate-y-[1px]";

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      className={clsx(base, variant === "primary" ? primary : secondary, className)}
    >
      {/* brilho interno */}
      <span
        aria-hidden
        className={clsx(
          "pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition duration-200",
          variant === "primary"
            ? "opacity-100 [background:radial-gradient(1200px_circle_at_0%_0%,rgba(255,255,255,0.22),transparent_40%)]"
            : "opacity-100 [background:radial-gradient(900px_circle_at_0%_0%,rgba(37,99,235,0.10),transparent_45%)]"
        )}
      />
      {/* borda “premium” no hover */}
      <span
        aria-hidden
        className={clsx(
          "pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset transition duration-200",
          variant === "primary"
            ? "ring-white/15 group-hover:ring-white/25"
            : "ring-slate-900/5 group-hover:ring-slate-900/10"
        )}
      />
      <span className="relative">{children}</span>
    </Link>
  );
}
