import Container from "../Container";

export default function Earnings() {
  return (
    <section id="ganhos" className="relative overflow-hidden py-14 sm:py-16">
      {/* fundo premium */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />
      <div className="pointer-events-none absolute -top-24 right-[-120px] h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[90px]" />

      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/70 p-7 shadow-[0_30px_80px_-60px_rgba(15,23,42,0.55)] backdrop-blur-xl sm:p-8">
          <div className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-indigo-600/10 blur-3xl" />

          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                Ganhos potenciais (exemplo)
              </h2>
              <p className="mt-2 text-slate-600">
                Um cenário simples vendendo para negócios locais. <b>Exemplo ilustrativo</b> — não é garantia de resultado.
              </p>
            </div>

            <div className="w-fit rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700">
              Receita recorrente mensal
            </div>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {/* card 1 */}
            <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-[0_14px_35px_-28px_rgba(15,23,42,0.25)] backdrop-blur">
              <div className="text-sm text-slate-600">3 barbearias</div>
              <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                3 × R$149
              </div>
              <div className="mt-2 text-slate-700">= <b>R$ 447/mês</b></div>
              <div className="mt-3 text-xs text-slate-500">
                Ex.: agenda online + recorrência
              </div>
            </div>

            {/* card 2 */}
            <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-[0_14px_35px_-28px_rgba(15,23,42,0.25)] backdrop-blur">
              <div className="text-sm text-slate-600">2 assistências</div>
              <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                2 × R$199
              </div>
              <div className="mt-2 text-slate-700">= <b>R$ 398/mês</b></div>
              <div className="mt-3 text-xs text-slate-500">
                Ex.: OS + histórico + recibos
              </div>
            </div>

            {/* total (destaque) */}
            <div className="relative overflow-hidden rounded-3xl border border-blue-600/20 bg-gradient-to-b from-blue-600 via-blue-700 to-indigo-700 p-6 text-white shadow-[0_22px_55px_-30px_rgba(37,99,235,0.80)]">
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/15 blur-3xl" />
              <div className="text-sm text-white/90">Total do exemplo</div>
              <div className="mt-1 text-4xl font-semibold tracking-tight">R$ 845/mês</div>
              <div className="mt-2 text-white/85">como renda extra recorrente</div>

              <div className="mt-4 rounded-2xl bg-white/10 p-3 text-xs text-white/85 ring-1 ring-white/15">
                Ajuste valores conforme seu preço e região.
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs text-slate-500">
            Dica: comece com 10 visitas no comércio local e use a demo para fechar os primeiros clientes.
          </p>
        </div>
      </Container>
    </section>
  );
}
