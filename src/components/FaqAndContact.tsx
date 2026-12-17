"use client";

import { ArrowUpRight, ChevronDown, Loader2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildLeadMessage, buildWhatsAppUrl, FAQS } from "@/lib/cgr-data";
import { trackEvent } from "@/lib/observability";

export function FaqAndContact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("Cascavel/PR");
  const [tipoObra, setTipoObra] = useState("Casa de Alto Padrão");
  const [possuiTerreno, setPossuiTerreno] = useState("Já tenho terreno");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const msg = buildLeadMessage({ nome, cidade, tipoObra, possuiTerreno });
    trackEvent("lead_form_submit", { cidade, tipoObra });

    window.setTimeout(() => {
      setSubmitting(false);
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }, 350);
  };

  return (
    <section
      id="duvidas"
      className="bg-white py-20 text-[#000204] lg:py-28 dark:bg-[#000204] dark:text-[#F4F5F6]"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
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

        <div id="contato" className="lg:col-span-6">
          <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-9 dark:border-[#1E242C] dark:bg-[#0B0E13]">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B97A14] dark:text-[#E5A93C]">
              Solicite orçamento
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold">
              Fale direto com a engenharia.
            </h3>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="lead-nome"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#4B5563] dark:text-[#8F98A3]"
                >
                  Seu nome
                </label>
                <input
                  id="lead-nome"
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: João Silva"
                  className="w-full border border-[#D1D5DB] bg-white px-4 py-3 text-base text-[#000204] placeholder:text-[#6B7280] focus:border-[#000204] focus:outline-none sm:text-sm dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#F4F5F6] dark:placeholder:text-[#8F98A3]/60 dark:focus:border-[#E5A93C]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="lead-cidade"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#4B5563] dark:text-[#8F98A3]"
                  >
                    Cidade da obra
                  </label>
                  <select
                    id="lead-cidade"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    className="w-full border border-[#D1D5DB] bg-white px-4 py-3 text-base text-[#000204] focus:border-[#000204] focus:outline-none sm:text-sm dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#F4F5F6] dark:focus:border-[#E5A93C]"
                  >
                    <option value="Cascavel/PR">Cascavel/PR</option>
                    <option value="Toledo/PR">Toledo/PR</option>
                    <option value="Oeste do Paraná">
                      Outra cidade (Oeste PR)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="lead-terreno"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#4B5563] dark:text-[#8F98A3]"
                  >
                    Situação atual
                  </label>
                  <select
                    id="lead-terreno"
                    value={possuiTerreno}
                    onChange={(e) => setPossuiTerreno(e.target.value)}
                    className="w-full border border-[#D1D5DB] bg-white px-4 py-3 text-base text-[#000204] focus:border-[#000204] focus:outline-none sm:text-sm dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#F4F5F6] dark:focus:border-[#E5A93C]"
                  >
                    <option value="Já tenho terreno">Já tenho terreno</option>
                    <option value="Já tenho projeto arquitetônico">
                      Já tenho projeto pronto
                    </option>
                    <option value="Estou planejando / buscando terreno">
                      Ainda planejando
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="lead-tipo"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#4B5563] dark:text-[#8F98A3]"
                >
                  Tipo de empreendimento
                </label>
                <select
                  id="lead-tipo"
                  value={tipoObra}
                  onChange={(e) => setTipoObra(e.target.value)}
                  className="w-full border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#000204] focus:border-[#000204] focus:outline-none dark:border-[#1E242C] dark:bg-[#000204] dark:text-[#F4F5F6] dark:focus:border-[#E5A93C]"
                >
                  <option value="Casa de Alto Padrão">
                    Casa de Alto Padrão
                  </option>
                  <option value="Prédio / Incorporação">
                    Prédio / Incorporação
                  </option>
                  <option value="Minha Casa Minha Vida">
                    Minha Casa Minha Vida
                  </option>
                </select>
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-cursor-label="Enviar"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#000204] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0B0E13] disabled:opacity-70 dark:bg-[#E5A93C] dark:text-[#000204] dark:hover:bg-[#F5B94B]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Preparando atendimento...</span>
                  </>
                ) : (
                  <>
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Continuar no WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
