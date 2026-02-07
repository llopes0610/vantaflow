import Container from "../Container";
import { suite } from "@/lib/site";

export default function Modules() {
  return (
    <section id="modulos" className="relative overflow-hidden py-14 sm:py-16">
      {/* fundo alternado premium */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.4] [background-image:radial-gradient(rgba(15,23,42,0.08)_1px,transparent_1px)] [background-size:22px_22px]" />

      <Container>
        <div className="relative">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            VantaFlow Suite: um ecossistema para revenda
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Você entra hoje com os módulos disponíveis e acompanha a evolução da suíte — novos sistemas adicionados
            ficam disponíveis para revenda conforme são lançados.
          </p>

          {/* Disponível agora */}
          <div className="mt-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-xl font-semibold text-slate-900">Disponível agora</h3>
              <span className="w-fit rounded-full bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-700">
                Inclusos no VantaFlow Suite
              </span>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {suite.includedNow.map((m) => (
                <div
                  key={m.name}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.35)] backdrop-blur-xl transition hover:-translate-y-[2px] hover:shadow-[0_30px_70px_-40px_rgba(15,23,42,0.45)]"
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-600/10 blur-3xl transition group-hover:bg-blue-600/15" />

                  <div className="inline-flex rounded-full bg-emerald-600/10 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {m.badge}
                  </div>

                  <h4 className="mt-3 text-xl font-semibold text-slate-900">{m.name}</h4>
                  <p className="mt-2 text-sm text-slate-600">{m.desc}</p>

                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="mt-[3px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/5">
                        ✓
                      </span>
                      Fácil de demonstrar e vender no bairro
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-[3px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/5">
                        ✓
                      </span>
                      Rápido para fechar os primeiros clientes
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-[3px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/5">
                        ✓
                      </span>
                      Ideal para gerar recorrência
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Em breve */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-slate-900">Em breve na suíte</h3>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Exemplos de módulos planejados. A ordem e o prazo podem variar conforme a evolução do produto.
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {suite.planned.map((m) => (
                <div
                  key={m.name}
                  className="rounded-3xl border border-slate-200/70 bg-white/70 p-5 shadow-[0_14px_35px_-28px_rgba(15,23,42,0.25)] backdrop-blur-xl"
                >
                  <div className="text-sm font-semibold text-slate-900">{m.name}</div>
                  <div className="mt-1 text-sm text-slate-600">{m.desc}</div>
                  <div className="mt-3 text-xs text-slate-500">Planejado • sujeito a roadmap</div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200/70 bg-slate-900/[0.03] p-5 text-sm text-slate-700">
              <b>Importante:</b> o VantaFlow Suite é atualizado continuamente. O acesso aos módulos futuros é liberado conforme
              forem lançados e disponibilizados pela equipe.
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
