import Container from "@/components/Container";
import Button from "@/components/Button";

export default function Obrigado() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_URL || "#";
  const painel = process.env.NEXT_PUBLIC_PAINEL_URL || "/"; // opcional

  return (
    <main className="relative overflow-hidden py-14 sm:py-16">
      {/* fundo premium */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[90px]" />

      <Container>
        <div className="relative mx-auto max-w-2xl">
          <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-7 shadow-[0_30px_80px_-60px_rgba(15,23,42,0.55)] backdrop-blur-xl sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-600/10 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              Pagamento aprovado
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
              Obrigado! Você já é parceiro da VantaFlow.
            </h1>

            <p className="mt-3 text-slate-600">
              Próximo passo: entre no nosso WhatsApp para receber as instruções de acesso,
              materiais de venda e o caminho de início rápido.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button href={whatsapp} className="w-full">
                Entrar no WhatsApp
              </Button>

              <Button href={painel} variant="secondary" className="w-full">
                Acessar painel
              </Button>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200/70 bg-white/70 p-4 text-sm text-slate-700">
              <b>Dica:</b> se você não receber a liberação em poucos minutos, me chama no WhatsApp com o e-mail da compra.
            </div>

            <p className="mt-4 text-xs text-slate-500">
              Se você caiu aqui sem ter comprado, volte para a página inicial e veja a oferta.
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}
