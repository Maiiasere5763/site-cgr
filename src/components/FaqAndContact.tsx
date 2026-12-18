"use client";

import { ArrowUpRight, ChevronDown, Loader2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  buildLeadMessage,
  buildWhatsAppUrl,
  FAQS,
  QUALIFICATION_OPTIONS,
} from "@/lib/cgr-data";
import { trackEvent } from "@/lib/observability";

export function FaqAndContact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState<string>(
    QUALIFICATION_OPTIONS.cidades[0],
  );
  const [outraCidade, setOutraCidade] = useState("");
  const [interesse, setInteresse] = useState<string>(
    QUALIFICATION_OPTIONS.interesses[0],
  );
  const [etapa, setEtapa] = useState<string>(QUALIFICATION_OPTIONS.etapas[0]);
  const [viabilizacao, setViabilizacao] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const msg = buildLeadMessage({
      nome,
      cidade,
      outraCidade,
      interesse,
      etapa,
      viabilizacao,
    });
    trackEvent("lead_form_submit", { cidade, interesse, etapa });

    window.setTimeout(() => {
      setSubmitting(false);
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }, 350);
  };

  const inputClassName =
    "w-full rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-base text-[#000204] placeholder:text-[#6B7280] transition-colors focus:border-[#B97A14] focus:ring-2 focus:ring-[#B97A14]/15 focus:outline-none sm:text-sm dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#F4F5F6] dark:placeholder:text-[#8F98A3]/60 dark:focus:border-[#E5A93C] dark:focus:ring-[#E5A93C]/15";

  const selectClassName =
    "cgr-select w-full rounded-xl border border-[#D1D5DB] bg-white py-3 pr-10 pl-4 text-base text-[#000204] transition-colors focus:border-[#B97A14] focus:ring-2 focus:ring-[#B97A14]/15 focus:outline-none sm:text-sm dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#F4F5F6] dark:focus:border-[#E5A93C] dark:focus:ring-[#E5A93C]/15";

  return (
    <section
      id="duvidas"
      className="bg-white py-20 text-[#000204] lg:py-28 dark:bg-[#000204] dark:text-[#F4F5F6]"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
            Perguntas Diretas
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
            Dúvidas antes de fechar o investimento.
          </h2>

          <div className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] dark:divide-[#1E242C] dark:border-[#1E242C]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-semibold transition-colors hover:text-[#B97A14] dark:hover:text-[#E5A93C]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#B97A14] transition-transform duration-300 dark:text-[#E5A93C] ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-sm leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div id="contato" className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 shadow-sm sm:p-9 dark:border-[#1E242C] dark:bg-[#0B0E13]">
            <div className="border-b border-[#E2E8F0] pb-6 dark:border-[#1E242C]">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
                VAMOS CONVERSAR SOBRE SEU PROJETO
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                Grandes projetos começam com uma conversa.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#8F98A3]">
                Conte-nos um pouco sobre seus planos. Nossa equipe está
                preparada para ajudar você a dar o próximo passo.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="lead-nome"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#000204] dark:text-[#F4F5F6]"
                  >
                    Seu nome
                  </label>
                  <input
                    id="lead-nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Como podemos chamar você?"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-cidade"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#000204] dark:text-[#F4F5F6]"
                  >
                    Cidade do empreendimento
                  </label>
                  <div className="relative">
                    <select
                      id="lead-cidade"
                      value={cidade}
                      onChange={(e) => setCidade(e.target.value)}
                      className={selectClassName}
                    >
                      {QUALIFICATION_OPTIONS.cidades.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#B97A14] dark:text-[#E5A93C]" />
                  </div>
                </div>
              </div>

              {cidade === "Outra cidade (informar)" && (
                <div>
                  <label
                    htmlFor="lead-outra-cidade"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#000204] dark:text-[#F4F5F6]"
                  >
                    Informe a cidade
                  </label>
                  <input
                    id="lead-outra-cidade"
                    type="text"
                    required
                    value={outraCidade}
                    onChange={(e) => setOutraCidade(e.target.value)}
                    placeholder="Ex.: Marechal Cândido Rondon/PR"
                    className={inputClassName}
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="lead-interesse"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#000204] dark:text-[#F4F5F6]"
                >
                  Qual é o seu interesse?
                </label>
                <div className="relative">
                  <select
                    id="lead-interesse"
                    value={interesse}
                    onChange={(e) => setInteresse(e.target.value)}
                    className={selectClassName}
                  >
                    {QUALIFICATION_OPTIONS.interesses.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#B97A14] dark:text-[#E5A93C]" />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="lead-etapa"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#000204] dark:text-[#F4F5F6]"
                  >
                    Em qual etapa você está?
                  </label>
                  <div className="relative">
                    <select
                      id="lead-etapa"
                      value={etapa}
                      onChange={(e) => setEtapa(e.target.value)}
                      className={selectClassName}
                    >
                      {QUALIFICATION_OPTIONS.etapas.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#B97A14] dark:text-[#E5A93C]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-viabilizacao"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#000204] dark:text-[#F4F5F6]"
                  >
                    Como pretende viabilizar o projeto? (Opcional)
                  </label>
                  <div className="relative">
                    <select
                      id="lead-viabilizacao"
                      value={viabilizacao}
                      onChange={(e) => setViabilizacao(e.target.value)}
                      className={selectClassName}
                    >
                      <option value="">Selecione uma opção</option>
                      {QUALIFICATION_OPTIONS.viabilizacao.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#B97A14] dark:text-[#E5A93C]" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-cursor-label="Enviar"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#000204] px-6 py-4 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#0B0E13] disabled:opacity-70 dark:bg-[#E5A93C] dark:text-[#000204] dark:hover:bg-[#F5B94B]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Preparando atendimento...</span>
                  </>
                ) : (
                  <>
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366] dark:text-[#000204]" />
                    <span>Enviar mensagem no WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-[#6B7280] dark:text-[#8F98A3]">
                Atendimento personalizado, sem compromisso.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
