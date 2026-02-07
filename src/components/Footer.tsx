import Container from "./Container";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* fundo */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
      <div className="pointer-events-none absolute -bottom-24 right-[-120px] h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-[90px]" />

      {/* linha premium */}
      <div className="relative h-[1px] w-full bg-gradient-to-r from-transparent via-blue-600/25 to-transparent" />

      <div className="relative border-t border-slate-200/60 bg-white/60 backdrop-blur-xl">
        <Container>
          <div className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 text-white shadow-[0_12px_28px_-18px_rgba(37,99,235,0.85)] ring-1 ring-white/20">
                <span className="text-sm font-extrabold">V</span>
              </div>

              <div>
                <div className="font-semibold tracking-tight text-slate-950">
                  VantaFlow
                </div>
                <div className="text-sm text-slate-600">
                  © {new Date().getFullYear()} — Todos os direitos reservados.
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
              <a
                className="relative font-medium transition hover:text-slate-950 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-gradient-to-r after:from-blue-600 after:to-indigo-600 after:transition-all after:duration-200 hover:after:w-full"
                href="/termos"
              >
                Termos
              </a>
              <a
                className="relative font-medium transition hover:text-slate-950 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-gradient-to-r after:from-blue-600 after:to-indigo-600 after:transition-all after:duration-200 hover:after:w-full"
                href="/privacidade"
              >
                Privacidade
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
