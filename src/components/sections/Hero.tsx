import Container from "../Container";
import Button from "../Button";

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
      <div className="text-[11px] font-semibold text-white/70">{label}</div>
      <div className="mt-1 text-sm font-semibold text-white">{value}</div>
    </div>
  );
}

function MiniCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-[0_20px_55px_-45px_rgba(0,0,0,0.85)] backdrop-blur-xl">
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="mt-1 text-sm text-white/75">{desc}</div>
    </div>
  );
}

export default function Hero() {
  const checkout = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#oferta";
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_URL || "#";

  return (
    <section className="relative isolate overflow-hidden bg-[#060B1A] text-white">
      {/* fundo premium */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-600/25 blur-[90px]" />
        <div className="absolute -bottom-40 right-[-120px] h-[520px] w-[520px] rounded-full bg-indigo-500/20 blur-[90px]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:18px_18px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.08] via-transparent to-black/30" />
      </div>

      <Container>
        <div className="relative grid gap-10 py-12 md:grid-cols-2 md:items-center md:py-20">
          {/* texto */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85 backdrop-blur-xl">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400/90" />
              Partner Program • Licença vitalícia de revenda
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
              Empreenda com{" "}
              <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                uma suíte de sistemas
              </span>{" "}
              na sua cidade.
            </h1>

            <p className="mt-4 text-white/80 md:text-lg">
              O <span className="font-semibold text-white">VantaFlow Suite</span> é um ecossistema em evolução para você{" "}
              <span className="font-semibold text-white">revender soluções digitais</span> para negócios locais.
              Você entra com acesso vitalício e acompanha{" "}
              <span className="font-semibold text-white">novos módulos</span> sendo adicionados ao longo do tempo.
            </p>

            <ul className="mt-6 space-y-2 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <span className="mt-[3px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                  ✓
                </span>
                Licença vitalícia para revender
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[3px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                  ✓
                </span>
                Ecossistema com módulos atuais + próximos lançamentos
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[3px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                  ✓
                </span>
                Painel do parceiro (clientes, links e gestão)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[3px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                  ✓
                </span>
                Materiais, scripts e treinamento para fechar no WhatsApp
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={checkout}>
                Quero comprar por <span className="font-extrabold">R$ 697</span>
              </Button>

              <Button
                href={whatsapp}
                variant="secondary"
                className="text-white border-white/15 bg-white/5 hover:bg-white/10"
              >
                Falar no WhatsApp
              </Button>
            </div>

            <p className="mt-3 text-xs text-white/60">
              Exemplos na página são ilustrativos. Não há promessa de lucro garantido.
            </p>
          </div>

          {/* product preview (sem vídeo) */}
          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-3 shadow-[0_30px_80px_-60px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              {/* topo do “app” */}
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
                  <span className="text-sm font-semibold text-white/90">
                    Painel do Parceiro
                  </span>
                </div>
                <span className="text-xs text-white/60">visão geral</span>
              </div>

              {/* “conteúdo” do app */}
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <MiniCard
                  title="Links & Demonstração"
                  desc="Tenha um link pronto para apresentar a solução e fechar no WhatsApp."
                />
                <MiniCard
                  title="Clientes & Gestão"
                  desc="Organize clientes, status e próximos passos da venda em um só lugar."
                />
                <MiniCard
                  title="Kit de Vendas"
                  desc="Scripts, artes e abordagem para você vender de forma simples."
                />
                <MiniCard
                  title="Suíte em Evolução"
                  desc="Novos módulos são adicionados ao longo do tempo para ampliar suas vendas."
                />
              </div>

              {/* stats */}
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <StatPill label="Modelo" value="Revenda local" />
                <StatPill label="Licença" value="Vitalícia" />
                <StatPill label="Revenda" value="Ilimitada" />
              </div>
            </div>

            {/* glow lateral */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl" />
          </div>
        </div>
      </Container>
    </section>
  );
}
