"use client";

import { useMemo, useState } from "react";

const items = [
  {
    q: "Preciso saber programar?",
    a: "Não. O VantaFlow Suite foi pensado para quem quer vender uma solução pronta. Você recebe acesso, materiais e um caminho claro de abordagem.",
  },
  {
    q: "Posso revender ilimitado?",
    a: "Sim. A licença do Partner Program permite revender os módulos do VantaFlow Suite para seus clientes. Recomendamos contrato e política de suporte bem definidos.",
  },
  {
    q: "Vou ter acesso a novos sistemas no futuro?",
    a: "Sim. Conforme novos módulos forem lançados e adicionados à suíte, eles ficam disponíveis para parceiros do VantaFlow Suite.",
  },
  {
    q: "Tem mensalidade?",
    a: "O acesso ao VantaFlow Suite é vitalício (pagamento único). Caso você queira hospedagem/suporte gerenciado pela equipe, pode existir um plano opcional.",
  },
  {
    q: "Para quem eu vendo primeiro?",
    a: "Para começar rápido: salões/barbearias (Agendamento) e assistências técnicas (Ordem de Serviço). Depois, você expande para PDV, estoque e financeiro conforme os módulos forem liberados.",
  },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      className={[
        "grid h-9 w-9 place-items-center rounded-xl border border-slate-200/70 bg-white/70 shadow-[0_12px_28px_-24px_rgba(15,23,42,0.35)] backdrop-blur transition",
        open ? "rotate-180" : "rotate-0",
      ].join(" ")}
      aria-hidden
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M6 9l6 6 6-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-slate-700"
        />
      </svg>
    </span>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  const idBase = useMemo(
    () => `vf-faq-${Math.random().toString(16).slice(2)}`,
    []
  );

  return (
    <section id="faq" className="relative overflow-hidden py-14 sm:py-16">
      {/* fundo premium */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
      <div className="pointer-events-none absolute -top-24 left-[-120px] h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[90px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(15,23,42,0.07)_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative mx-auto w-full max-w-6xl px-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 shadow-[0_10px_25px_-22px_rgba(15,23,42,0.35)] backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-indigo-600/80" />
            Dúvidas frequentes
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
            Perguntas que todo parceiro faz
          </h2>
          <p className="mt-2 text-slate-600">
            Respostas objetivas para você começar com clareza e segurança.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {items.map((it, idx) => {
            const isOpen = open === idx;
            const btnId = `${idBase}-btn-${idx}`;
            const panelId = `${idBase}-panel-${idx}`;

            return (
              <div
                key={it.q}
                className={[
                  "group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/70 shadow-[0_14px_35px_-28px_rgba(15,23,42,0.25)] backdrop-blur transition",
                  isOpen ? "ring-1 ring-blue-600/15" : "hover:-translate-y-[1px]",
                ].join(" ")}
              >
                {/* brilho */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-600/10 blur-3xl opacity-70" />

                <button
                  id={btnId}
                  aria-controls={panelId}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  onClick={() => setOpen(isOpen ? null : idx)}
                >
                  <span className="text-[15px] font-semibold tracking-tight text-slate-900">
                    {it.q}
                  </span>
                  <Chevron open={isOpen} />
                </button>

                {/* painel animado sem libs */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={[
                    "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  ].join(" ")}
                >
                  <div className="overflow-hidden px-5 pb-5 sm:px-6">
                    <div className="text-sm leading-relaxed text-slate-600">
                      {it.a}
                    </div>
                  </div>
                </div>

                {/* linha inferior suave */}
                <div className="pointer-events-none h-[1px] w-full bg-gradient-to-r from-transparent via-slate-200/70 to-transparent" />
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Se ainda ficou alguma dúvida, fale com a gente no WhatsApp.
        </p>
      </div>
    </section>
  );
}
