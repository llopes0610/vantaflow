import Container from "../Container";
import Button from "../Button";

export default function Offer() {
  const checkout = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#";

  return (
    <section id="oferta" className="relative overflow-hidden py-14 sm:py-16">
      {/* fundo alternado premium */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.45] [background-image:radial-gradient(rgba(15,23,42,0.07)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[90px]" />

      <Container>
        <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
          {/* texto */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 shadow-[0_10px_25px_-22px_rgba(15,23,42,0.35)] backdrop-blur-xl">
              <span className="inline-block h-2 w-2 rounded-full bg-blue-600/80" />
              Acesso vitalício • Revenda ilimitada
            </div>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
              Entre como parceiro vitalício
            </h2>

            <p className="mt-3 text-slate-600">
              Você entra no <b>VantaFlow Suite</b> (acesso vitalício) e pode revender os módulos disponíveis hoje — e os{" "}
              <b>novos sistemas adicionados</b> à suíte conforme forem lançados. Um negócio digital com potencial de escala local.
            </p>

            <ul className="mt-6 space-y-2 text-sm text-slate-700">
              {[
                "Acesso vitalício ao kit",
                "Acesso aos módulos atuais e futuros do Suite",
                "Revendas ilimitadas",
                "Scripts de WhatsApp e abordagem",
                "Artes prontas para divulgação",
                "Tutorial de início rápido",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-[3px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/5">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* card oferta premium */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-r from-blue-600/15 via-indigo-600/10 to-transparent blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/70 p-7 shadow-[0_30px_80px_-60px_rgba(15,23,42,0.60)] backdrop-blur-xl sm:p-8">
              {/* brilho */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-600/10 blur-3xl" />
              <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-indigo-600/10 blur-3xl" />

              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-blue-700">
                  Oferta de lançamento
                </div>
                <div className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700">
                  Pagamento único
                </div>
              </div>

              {/* preço com destaque */}
              <div className="mt-3">
                <div className="flex items-end gap-3">
                  <div className="text-5xl font-semibold tracking-tight text-slate-900">
                    R$ 697
                  </div>
                  <div className="pb-1 text-sm text-slate-600">
                    acesso vitalício
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-blue-600/15 bg-gradient-to-b from-blue-600/10 to-transparent p-4 text-sm text-slate-700">
                  <b>Você entra hoje</b> e já pode revender os módulos atuais + acompanhar os próximos lançamentos da suíte.
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <Button href={checkout} className="w-full">
                  Quero iniciar agora
                </Button>

                {/* garantia */}
                <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 text-xs text-slate-600 backdrop-blur">
                  <div className="flex items-start gap-2">
                    <span className="mt-[2px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600/10 text-emerald-700">
                      ✓
                    </span>
                    <div>
                      <b>Garantia de 7 dias</b> (recomendado). Você pode ajustar conforme sua política.
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Importante: exemplos de ganhos são ilustrativos e dependem da sua execução e do mercado local.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
