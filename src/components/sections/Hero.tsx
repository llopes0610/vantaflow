import Container from "../Container";
import Button from "../Button";
import FeatureCard from "../FeatureCard";

export default function Hero() {
  const checkout = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#oferta";
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_URL || "#";
  const video = process.env.NEXT_PUBLIC_VIDEO_URL || "";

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

          {/* vídeo + cards (sem expor “só 2 módulos”) */}
          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-3 shadow-[0_30px_80px_-60px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                {video ? (
                  <iframe
                    className="h-full w-full"
                    src={video}
                    title="VantaFlow — Apresentação"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center text-white/70">
                    Configure NEXT_PUBLIC_VIDEO_URL no .env.local
                  </div>
                )}
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <FeatureCard
                  title="Painel do Parceiro"
                  description="Links, clientes, organização e visão do seu crescimento."
                />
                <FeatureCard
                  title="Kit de Vendas"
                  description="Scripts, artes e abordagem pronta para fechar no WhatsApp."
                />
                <FeatureCard
                  title="Sistemas em Evolução"
                  description="A suíte cresce com novos módulos liberados ao longo do tempo."
                />
                <FeatureCard
                  title="Revenda Ilimitada"
                  description="Você define preço, pacote e posicionamento no seu bairro."
                />
              </div>
            </div>

            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl" />
          </div>
        </div>
      </Container>
    </section>
  );
}
