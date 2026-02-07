import Container from "./Container";
import Button from "./Button";
import clsx from "clsx";

export default function Navbar() {
  const checkout = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#oferta";

  const linkBase =
    "relative text-sm font-medium text-slate-700 transition hover:text-slate-950";
  const linkUnderline =
    "after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-gradient-to-r after:from-blue-600 after:to-indigo-600 after:transition-all after:duration-200 hover:after:w-full";

  return (
    <header className="sticky top-0 z-50">
      {/* faixa premium no topo */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-600/30 to-transparent" />

      <div className="border-b border-slate-200/60 bg-white/70 backdrop-blur-xl">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <a href="#" className="group flex items-center gap-3">
              {/* Logo premium */}
              <div className="relative">
                <div className="absolute -inset-2 rounded-2xl bg-blue-600/15 blur-xl opacity-0 transition group-hover:opacity-100" />
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 text-white shadow-[0_12px_28px_-18px_rgba(37,99,235,0.85)] ring-1 ring-white/25">
                  <span className="text-sm font-extrabold">V</span>
                </div>
              </div>

              <div className="leading-tight">
                <div className="font-semibold tracking-tight text-slate-950">
                  VantaFlow
                </div>
                <div className="text-xs text-slate-500">Partner Program</div>
              </div>
            </a>

            {/* Links (desktop) */}
            <nav className="hidden items-center gap-7 md:flex">
              <a href="#modulos" className={clsx(linkBase, linkUnderline)}>
                Módulos
              </a>
              <a href="#ganhos" className={clsx(linkBase, linkUnderline)}>
                Ganhos
              </a>
              <a href="#oferta" className={clsx(linkBase, linkUnderline)}>
                Oferta
              </a>
              <a href="#faq" className={clsx(linkBase, linkUnderline)}>
                FAQ
              </a>
            </nav>

            {/* CTA */}
            <div className="flex items-center gap-2">
              <Button href={checkout} className="hidden md:inline-flex">
                Quero ser parceiro
              </Button>
              <Button href={checkout} className="md:hidden">
                Comprar
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
