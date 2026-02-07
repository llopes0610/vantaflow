import Container from "../Container";

export default function SocialProof() {
  return (
    <section className="py-16 bg-white">
      <Container>
        <h2 className="text-3xl font-semibold tracking-tight">Quem está entrando para a VantaFlow</h2>
        <p className="mt-2 text-slate-600">
          Quando você tiver clientes reais, substitua os placeholders por provas sociais reais.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { name: "Marcos S.", text: "Fechei meus primeiros clientes com a demo e WhatsApp. Ficou muito mais fácil vender." },
            { name: "Aline P.", text: "O módulo de agendamento resolveu a bagunça do meu salão e virou fácil de oferecer para outros." },
            { name: "Rafael G.", text: "Assistência técnica precisa disso. OS + recibo + status melhora a confiança do cliente." },
          ].map((t) => (
            <div key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="font-semibold">{t.name}</div>
              <p className="mt-2 text-sm text-slate-600">“{t.text}”</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
