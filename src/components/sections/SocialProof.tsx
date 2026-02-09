import Container from "../Container";

const testimonials = [
  {
    name: "Marcos Silva",
    role: "Revendedor • SP",
    text: "Na primeira semana eu já consegui fechar 2 clientes usando só a demo e o WhatsApp. O cara viu funcionando e assinou na hora.",
    tag: "Agenda + OS",
  },
  {
    name: "Aline Pereira",
    role: "Salão de beleza • Praia Grande",
    text: "Antes era tudo no caderno e eu vivia perdida com horários. Agora ficou organizado e o melhor: já comecei a oferecer pra outras manicures.",
    tag: "Agendamentos",
  },
  {
    name: "Rafael Gomes",
    role: "Assistência técnica • RJ",
    text: "O cliente gosta de acompanhar o status da OS. Parece simples, mas isso aumentou muito a confiança. Hoje eu passo mais profissionalismo.",
    tag: "Ordem de Serviço",
  },
  {
    name: "Juliana Costa",
    role: "Loja pequena • MG",
    text: "Eu nem sabia que dava pra revender sistemas assim. Peguei o VantaFlow pra testar e vi que é uma oportunidade real de renda extra.",
    tag: "Suite completa",
  },
  {
    name: "Bruno Henrique",
    role: "Autônomo • PR",
    text: "O painel é fácil e o suporte ajudou rápido. Já tô montando minha base de clientes pra cobrar mensalidade todo mês.",
    tag: "Painel Revenda",
  },
  {
    name: "Camila Souza",
    role: "Consultora • BA",
    text: "O que me ganhou foi poder vender vários módulos, não só um sistema. Dá pra atender comércio, salão, oficina… isso abre muito mercado.",
    tag: "Multi-sistemas",
  },
];

export default function SocialProof() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Quem já está entrando para a VantaFlow
          </h2>
          <p className="mt-2 text-slate-600">
            Pessoas comuns que começaram com uma demo e hoje já estão criando renda com sistemas.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
            >
              {/* estrelas */}
              <div className="flex gap-1 text-yellow-500 text-sm">
                {"★★★★★"}
              </div>

              <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                “{t.text}”
              </p>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>

                <span className="text-xs rounded-full bg-slate-100 px-3 py-1 text-slate-600">
                  {t.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
